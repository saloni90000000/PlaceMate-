import { events } from '@/db/schema';
import { db } from '@/db';
import { eq, and, gte } from 'drizzle-orm';

export interface Event {
  id: string;
  name: string;
  description: string;
  category: 'placement' | 'academic' | 'cultural';
  date: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export class EventsService {
  async getAllEvents(): Promise<Event[]> {
    return await db.select().from(events);
  }

  async getEventsByCategory(category: 'placement' | 'academic' | 'cultural'): Promise<Event[]> {
    // For now, we'll filter by type field assuming it maps to categories
    return await db.select().from(events).where(eq(events.type, category));
  }

  async getUpcomingEvents(): Promise<Event[]> {
    const currentDate = new Date().toISOString();
    return await db.select().from(events).where(
      and(
        eq(events.status, 'ACTIVE'),
        gte(events.startDate, currentDate)
      )
    );
  }

  async getEventById(id: string): Promise<Event | null> {
    const result = await db.select().from(events).where(eq(events.id, id));
    return result[0] || null;
  }

  async createEvent(eventData: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>): Promise<Event> {
    const newEvent = {
      name: eventData.name,
      description: eventData.description,
      type: eventData.category,
      status: 'DRAFT',
      startDate: new Date(eventData.date).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const result = await db.insert(events).values(newEvent).returning();
    return result[0];
  }

  async updateEvent(id: string, eventData: Partial<Event>): Promise<Event | null> {
    const updatedEvent = {
      ...eventData,
      updatedAt: new Date().toISOString(),
    };
    const result = await db.update(events)
      .set(updatedEvent)
      .where(eq(events.id, id))
      .returning();
    return result[0] || null;
  }

  async deleteEvent(id: string): Promise<void> {
    await db.delete(events).where(eq(events.id, id));
  }
}

export const eventsService = new EventsService();
