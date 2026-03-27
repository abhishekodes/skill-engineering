import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { MemoryService } from '../memory/memory.service';
import { ChatRequestDto, ChatResponseDto } from './dto/chat.dto';
import { GenerateSkillDto } from './dto/generate-skill.dto';

@ApiTags('Chat')
@Controller('chat')
export class ChatController {

  constructor(
    private chatService: ChatService,
    private memoryService: MemoryService
  ) { }

  @Post()
  @ApiOperation({ summary: 'Send a message to the AI assistant' })
  @ApiResponse({
    status: 200,
    description: 'The AI assistant response',
    type: ChatResponseDto,
  })
  async chat(@Body() body: ChatRequestDto): Promise<ChatResponseDto> {
    const answer = await this.chatService.chat(body.message, body.sessionId);

    return {
      answer,
    };
  }

  @Get('sessions')
  @ApiOperation({ summary: 'List all chat sessions' })
  async listSessions() {
    return this.memoryService.listSessions();
  }

  @Post('sessions')
  @ApiOperation({ summary: 'Create a new chat session' })
  async createSession(@Body('title') title: string) {
    return this.memoryService.createSession(title);
  }

  @Get('sessions/:id')
  @ApiOperation({ summary: 'Get history for a specific session' })
  async getSessionHistory(@Param('id') id: string) {
    return this.memoryService.getChatHistory(id);
  }

  @Delete('sessions/:id')
  @ApiOperation({ summary: 'Delete a chat session' })
  async deleteSession(@Param('id') id: string) {
    return this.memoryService.deleteSession(id);
  }

  @Post('generate-skill')
  @ApiOperation({ summary: 'Generate skill details based on core inputs' })
  async generateSkill(@Body() body: GenerateSkillDto) {
    return this.chatService.generateSkill(body);
  }

}