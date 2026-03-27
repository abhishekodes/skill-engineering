import { Injectable } from '@nestjs/common';
import fetch from 'node-fetch';
import { MemoryService } from '../memory/memory.service';

@Injectable()
export class ToolsService {
  constructor(private readonly memory: MemoryService) {}

  async getWeather(city: string): Promise<string> {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city,
    )}&appid=${process.env.WEATHER_API_KEY}&units=metric`;

    try {
      const res = await fetch(url);
      console.log('weather tool called....');
      const data: any = await res.json();

      if (!data.main) return `Weather not available for "${city}"`;

      return `Weather in ${city}: ${data.main.temp}°C ${data.weather[0].description}`;
    } catch (error) {
      return `Failed to fetch weather data for "${city}"`;
    }
  }

  async webSearch(query: string): Promise<string> {
    const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(
      query,
    )}&format=json`;

    try {
      const res = await fetch(url);
      const data: any = await res.json();

      const results: string[] = [];

      if (data.AbstractText) results.push(data.AbstractText);

      if (data.RelatedTopics) {
        data.RelatedTopics.slice(0, 3).forEach((t: any) => {
          if (t.Text) results.push(t.Text);
        });
      }

      return results.length > 0
        ? results.join('\n')
        : 'No search results found';
    } catch (error) {
      return 'Failed to perform web search';
    }
  }

  async listAllDatabases(): Promise<string> {
    try {
      const result = await this.memory.listDatabases();
      return JSON.stringify(result.databases, null, 2);
    } catch (error) {
      return 'Failed to list databases.';
    }
  }

  async listAllCollections(dbName: string): Promise<string> {
    try {
      const collections = await this.memory.listCollections(dbName);
      return JSON.stringify(collections, null, 2);
    } catch (error) {
      return `Failed to list collections in ${dbName}.`;
    }
  }

  async executeAdminQuery(
    dbName: string,
    collectionName: string,
    query: any,
  ): Promise<string> {
    try {
      const results = await this.memory.queryCollection(
        dbName,
        collectionName,
        query,
      );
      return JSON.stringify(results, null, 2);
    } catch (error) {
      return `Failed to execute query on ${dbName}.${collectionName}.`;
    }
  }
}
