import { Injectable } from '@nestjs/common'
import { GoogleGenAI } from "@google/genai"

@Injectable()
export class GeminiService {

    private ai: GoogleGenAI

    constructor() {
        this.ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        })
    }

    async generate(prompt: string) {

        try {
            const response = await this.ai.models.generateContent({
                model: "gemini-3-flash-preview",
                contents: prompt
            })

            return response.text
        } catch (error) {
            throw error;
        }
    }

    async embed(text: string) {

        const response = await this.ai.models.embedContent({
            model: "text-embedding-004",
            contents: text
        })

        return response.embeddings[0].values
    }
}