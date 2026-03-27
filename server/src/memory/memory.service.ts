import { Injectable } from '@nestjs/common';
import { InjectModel, InjectConnection } from '@nestjs/mongoose';
import { Model, Connection } from 'mongoose';
import { Message, MessageDocument } from './schema/message.schema';
import { Session, SessionDocument } from './schema/session.schema';

@Injectable()
export class MemoryService {
  constructor(
    @InjectModel(Message.name) private readonly messageModel: Model<MessageDocument>,
    @InjectModel(Session.name) private readonly sessionModel: Model<SessionDocument>,
    @InjectConnection() private readonly connection: Connection,
  ) { }

  async createSession(title: string = 'New Chat'): Promise<Session> {
    const newSession = new this.sessionModel({ title });
    return newSession.save();
  }

  async listSessions(): Promise<Session[]> {
    return this.sessionModel.find().sort({ createdAt: -1 }).exec();
  }

  async deleteSession(sessionId: string): Promise<any> {
    await this.messageModel.deleteMany({ sessionId }).exec();
    return this.sessionModel.findByIdAndDelete(sessionId).exec();
  }

  async saveMessage(role: string, content: string, sessionId?: string): Promise<Message> {
    const newMessage = new this.messageModel({ role, content, sessionId });
    return newMessage.save();
  }

  async getChatHistory(sessionId?: string, limit: number = 20): Promise<Message[]> {
    const query = sessionId ? { sessionId } : {};
    return this.messageModel.find(query).sort({ createdAt: 1 }).limit(limit).exec();
  }

  async listDatabases(): Promise<any> {
    const admin = this.connection.db.admin();
    return admin.listDatabases();
  }

  async listCollections(dbName: string): Promise<any> {
    const db = this.connection.useDb(dbName);
    return db.listCollections();
  }

  async queryCollection(
    dbName: string,
    collectionName: string,
    query: any,
  ): Promise<any[]> {
    const db = this.connection.useDb(dbName);
    const collection = db.collection(collectionName);
    return collection.find(query).limit(20).toArray();
  }
}
