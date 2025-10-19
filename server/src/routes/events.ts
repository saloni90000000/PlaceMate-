import { Hono } from 'hono';
import { z } from 'zod';
import { eventsService } from '@/services/events.service';

const eventsRouter = new Hono();

// Get all events
eventsRouter.get('/', async (c) => {
  const events = await eventsService.getAllEvents();
  return c.json({
    success: true,
    data: events,
    message: 'Events retrieved successfully'
  });
});

// Get events by category
eventsRouter.get('/category/:category', async (c) => {
  const { category } = c.req.param();
  const events = await eventsService.getEventsByCategory(category as any);
  return c.json({
    success: true,
    data: events,
    message: `Events in ${category} category retrieved successfully`
  });
});

// Get upcoming events
eventsRouter.get('/upcoming', async (c) => {
  const events = await eventsService.getUpcomingEvents();
  return c.json({
    success: true,
    data: events,
    message: 'Upcoming events retrieved successfully'
  });
});

// Get event by ID
eventsRouter.get('/:id', async (c) => {
  const { id } = c.req.param();
  const event = await eventsService.getEventById(id);
  if (!event) {
    return c.json({
      success: false,
      message: 'Event not found'
    }, 404);
  }
  return c.json({
    success: true,
    data: event,
    message: 'Event retrieved successfully'
  });
});

// Create new event
eventsRouter.post('/', async (c) => {
  const body = await c.req.json();
  const event = await eventsService.createEvent(body);
  return c.json({
    success: true,
    data: event,
    message: 'Event created successfully'
  }, 201);
});

// Update event
eventsRouter.put('/:id', async (c) => {
  const { id } = c.req.param();
  const body = await c.req.json();
  const event = await eventsService.updateEvent(id, body);
  return c.json({
    success: true,
    data: event,
    message: 'Event updated successfully'
  });
});

// Delete event
eventsRouter.delete('/:id', async (c) => {
  const { id } = c.req.param();
  await eventsService.deleteEvent(id);
  return c.json({
    success: true,
    message: 'Event deleted successfully'
  });
});

export { eventsRouter };
