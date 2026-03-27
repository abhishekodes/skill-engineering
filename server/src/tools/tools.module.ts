import { Module } from '@nestjs/common';
import { ToolsService } from './tools.service';
import { MemoryModule } from 'src/memory/memory.module';

@Module({
    imports: [MemoryModule],
  providers: [ToolsService],
  exports: [ToolsService],
})
export class ToolsModule {}
