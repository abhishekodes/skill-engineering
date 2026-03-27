import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Message, MessageSchema } from './schema/message.schema';
import { Session, SessionSchema } from './schema/session.schema';
import { MemoryService } from './memory.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Message', schema: MessageSchema },
      { name: 'Session', schema: SessionSchema },
    ]),
  ],
  providers: [MemoryService],
  exports: [MemoryService],
})
export class MemoryModule { }
