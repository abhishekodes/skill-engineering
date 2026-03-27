import { Injectable } from '@nestjs/common';
import { GeminiService } from '../gemini/gemini.service';
import { MemoryService } from '../memory/memory.service';
import { ToolsService } from '../tools/tools.service';

@Injectable()
export class ChatService {
  constructor(
    private readonly gemini: GeminiService,
    private readonly memory: MemoryService,
    private readonly tools: ToolsService,
  ) { }

  async chat(message: string, sessionId?: string) {
    try {
      // Save user message to DB
      await this.memory.saveMessage('user', message, sessionId);

      // Get chat history for context
      const history = await this.memory.getChatHistory(sessionId, 10);
      const historyContext = history
        .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
        .join('\n');

      // Determine relevant tool data
      const toolData = await this.getToolData(message);

      /*
      PROMPT ENGINEERING
      */
      const prompt = `
You are an intelligent System Administrator. You have full access to the local MongoDB environment.
Use the provided tool data and chat history to answer the user's questions.

Chat History:
${historyContext}

Tool Results:
${toolData || 'No tool data used.'}

User Question:
${message}
`;

      const response = await this.gemini.generate(prompt);

      // Save AI response to DB
      await this.memory.saveMessage('assistant', response, sessionId);

      return response;
    } catch (error: any) {

      let friendlyMessage = "I'm sorry, I'm having trouble connecting to my brain right now.";

      const isQuotaError =
        error.status === 429 ||
        error.code === 429 ||
        error.status === 'RESOURCE_EXHAUSTED' ||
        (error.message && (
          error.message.toLowerCase().includes('quota') ||
          error.message.toLowerCase().includes('rate limit') ||
          error.message.toLowerCase().includes('resource_exhausted')
        ));

      if (isQuotaError) {
        friendlyMessage = "⚠️ **Gemini API Quota Exceeded.** I've reached the limit of my free tier requests. Please wait about a minute before trying again.";
      } else if (error.message) {
        friendlyMessage = `Error: ${error.message}`;
      }

      // Try to save the error message to memory if possible
      try {
        await this.memory.saveMessage('assistant', friendlyMessage, sessionId);
      } catch (memError) {
        friendlyMessage = "I'm sorry, I'm having trouble connecting to my brain right now.";
        await this.memory.saveMessage('assistant', friendlyMessage, sessionId);
      }

      return friendlyMessage;
    }
  }

  private async getToolData(message: string): Promise<string> {
    const lowerMessage = message.toLowerCase();
    const toolResults: string[] = [];

    // Weather tool
    if (lowerMessage.includes('weather')) {
      const extractionPrompt = `
Extract only the location name from the following weather-related query. 
Return only the name of the city/state/country, nothing else.

Query: "${message}"
`;
      try {
        const location = await this.gemini.generate(extractionPrompt);
        const cleanLocation = location.trim().replace(/[".]$/g, '');

        if (cleanLocation && cleanLocation.length > 0) {
          toolResults.push(await this.tools.getWeather(cleanLocation));
        }
      } catch (error: any) {
        const isQuotaError = error.status === 429 || error.code === 429 || error.status === 'RESOURCE_EXHAUSTED' || (error.message && error.message.toLowerCase().includes('quota'));
        if (isQuotaError) throw error;
      }
    }

    // Web search tool
    if (
      lowerMessage.includes('latest') ||
      lowerMessage.includes('news') ||
      lowerMessage.includes('search web') ||
      lowerMessage.includes('how to')
    ) {
      toolResults.push(await this.tools.webSearch(message));
    }

    // Database Admin Tools

    // 1. List Databases
    if (lowerMessage.includes('list databases') || lowerMessage.includes('show databases') || lowerMessage.includes('all databases')) {
      toolResults.push("Databases:\n" + await this.tools.listAllDatabases());
    }

    // 2. List Collections
    if (lowerMessage.includes('collections') || lowerMessage.includes('tables')) {
      const extractionPrompt = `Identify the database name from the user's request. Return ONLY the name. Request: "${message}"`;
      try {
        const dbName = (await this.gemini.generate(extractionPrompt)).trim();
        if (dbName) {
          toolResults.push(`Collections in ${dbName}:\n` + await this.tools.listAllCollections(dbName));
        }
      } catch (error: any) {
        const isQuotaError = error.status === 429 || error.code === 429 || error.status === 'RESOURCE_EXHAUSTED' || (error.message && error.message.toLowerCase().includes('quota'));
        if (isQuotaError) throw error;
      }
    }

    // 3. Query Database (General)
    if (
      lowerMessage.includes('find') ||
      lowerMessage.includes('query') ||
      lowerMessage.includes('search database') ||
      lowerMessage.includes('get data') ||
      lowerMessage.includes('what is in')
    ) {
      const queryPrompt = `
Generate a MongoDB JSON query for the user's request.
Return a JSON object with keys: "dbName", "collectionName", and "query" (the selection filter).
Return ONLY the JSON object.

Request: "${message}"
`;
      try {
        const resultStr = await this.gemini.generate(queryPrompt);
        const cleanResultStr = resultStr.trim().replace(/^```json/, '').replace(/```$/, '');
        const { dbName, collectionName, query } = JSON.parse(cleanResultStr);

        if (dbName && collectionName && query) {
          toolResults.push(
            `Query result from ${dbName}.${collectionName}:\n` +
            (await this.tools.executeAdminQuery(dbName, collectionName, query)),
          );
        }
      } catch (error: any) {
        const isQuotaError = error.status === 429 || error.code === 429 || error.status === 'RESOURCE_EXHAUSTED' || (error.message && error.message.toLowerCase().includes('quota'));
        if (isQuotaError) throw error;
      }
    }

    return toolResults.join('\n\n');
  }

  async generateSkill(dto: any) {
    const prompt = `
Generate a detailed SKILL.md configuration in JSON format based on the following 3 key inputs:
- Name: "${dto.name}"
- Goal: "${dto.goal}"
- Activation Phrase: "${dto.triggerPhrase}"

The output MUST be a JSON object that strictly follows this structure:
{
  "name": string (the provided name),
  "triggerPhrase": string (the provided phrase),
  "platform": "claude_code" | "claude_cowork" | "openai" | "google" | "other",
  "goal": string (the provided goal),
  "tools": string (suggest appropriate tools, e.g., "Search, Code Interpreter"),
  "mcpConnectors": string (suggest appropriate MCP connectors if applicable),
  "steps": [
    {
      "title": string,
      "description": string,
      "humanInLoop": boolean,
      "humanInLoopType": "checkbox" | "open_field" | "single_select" | "multi_select" | "none",
      "referenceFile": string (optional filename),
      "expectedOutput": string
    }
  ] (at least 3 steps, max 7),
  "referenceFiles": [
    {
      "name": string,
      "type": "text" | "asset" | "code_script" | "mcp_instructions",
      "description": string
    }
  ] (at least 1 reference file),
  "rules": string (at least 5 relevant safety and quality rules),
  "selfImproving": true,
  "selfImprovingNote": string,
  "outputFormat": "markdown" | "json" | "html" | "plain_text" | "file",
  "multipleVariations": true
}

Return ONLY the raw JSON object. Do not include markdown formatting or explanations.
`;

    try {
      const response = await this.gemini.generate(prompt);
      const cleanJson = response.trim().replace(/^```json/, '').replace(/```$/, '');
      return JSON.parse(cleanJson);
    } catch (error) {
      throw error;
    }
  }
}