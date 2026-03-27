import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type MessageDocument = HydratedDocument<Message>;

@Schema({ timestamps: true })
export class Message {
    @Prop({ required: true, enum: ['user', 'assistant', 'system'] })
    role: string;

    @Prop({ required: true })
    content: string;

    @Prop()
    sessionId?: string;

    @Prop({ type: Date, default: Date.now })
    createdAt: Date;
}

export const MessageSchema = SchemaFactory.createForClass(Message);