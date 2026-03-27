import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength } from 'class-validator';

export class GenerateSkillDto {
  @ApiProperty({ description: 'The name of the skill', example: 'Infographic-Generator' })
  @IsString()
  @MinLength(3)
  @MaxLength(60)
  name: string;

  @ApiProperty({ description: 'What the skill accomplishes', example: 'Generate visual infographics from data' })
  @IsString()
  @MinLength(20)
  @MaxLength(1000)
  goal: string;

  @ApiProperty({ description: 'When the agent should trigger this skill', example: 'When the user wants to generate a visual infographic from data' })
  @IsString()
  @MinLength(10)
  @MaxLength(200)
  triggerPhrase: string;
}
