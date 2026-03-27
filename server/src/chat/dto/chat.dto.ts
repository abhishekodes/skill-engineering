import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class ChatRequestDto {
  @ApiProperty({
    description: 'The message to send to the AI assistant',
    example: 'What is the weather in London?',
  })
  @IsString()
  @IsNotEmpty()
  message: string;

  @ApiProperty({
    description: 'The session ID for the chat',
    example: '64f1a2...',
    required: false,
  })
  @IsString()
  @IsOptional()
  sessionId?: string;
}

export class SessionResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  createdAt: Date;
}

export class ChatResponseDto {
  @ApiProperty({
    description: 'The response from the AI assistant',
    example: 'The weather in London is currently 15°C and cloudy.',
  })
  answer: string;
}
