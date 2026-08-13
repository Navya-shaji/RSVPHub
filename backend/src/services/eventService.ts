import eventRepository from '../repositories/eventRepository';
import rsvpRepository from '../repositories/rsvpRepository';
import { CreateEventInput, UpdateEventInput, EventWithCreator } from '../types';


export class ValidationError extends Error {
  status = 400;
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends Error {
  status = 404;
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class ForbiddenError extends Error {
  status = 403;
  constructor(message: string) {
    super(message);
    this.name = 'ForbiddenError';
  }
}

export class UnauthorizedError extends Error {
  status = 401;
  constructor(message: string) {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

const eventService = {
  
  async listEvents(search?: string): Promise<EventWithCreator[]> {
    return eventRepository.findAll({ search });
  },

  
  async getEventWithAttendees(id: number): Promise<any> {
    const event = await eventRepository.findById(id);
    if (!event) {
      throw new NotFoundError('Event not found');
    }
    const attendees = await rsvpRepository.findByEvent(id);
    return {
      ...event,
      attendees
    };
  },

  
  async createEvent(userId: number, data: Partial<CreateEventInput>): Promise<EventWithCreator | null> {
    if (!data.title || !data.location || !data.event_time) {
      throw new ValidationError('Title, location, and event time are required');
    }

    const eventTime = new Date(data.event_time);
    if (isNaN(eventTime.getTime())) {
      throw new ValidationError('Invalid event time format');
    }
    if (eventTime.getTime() < Date.now() - 60000) {
      throw new ValidationError('Event time cannot be in the past');
    }

    return eventRepository.create({
      title: data.title,
      description: data.description || null,
      location: data.location,
      event_time: data.event_time,
      created_by: userId
    });
  },

  
  async updateEvent(eventId: number, userId: number, data: Partial<UpdateEventInput>): Promise<EventWithCreator | null> {
    const event = await eventRepository.findById(eventId);
    if (!event) {
      throw new NotFoundError('Event not found');
    }

    
    if (event.created_by !== userId) {
      throw new ForbiddenError('You are not authorized to update this event');
    }

    if (data.event_time !== undefined) {
      const eventTime = new Date(data.event_time);
      if (isNaN(eventTime.getTime())) {
        throw new ValidationError('Invalid event time format');
      }
      if (eventTime.getTime() < Date.now() - 60000) {
        throw new ValidationError('Event time cannot be in the past');
      }
    }

    
    const updatedTitle = data.title !== undefined ? data.title : event.title;
    const updatedDescription = data.description !== undefined ? data.description : event.description;
    const updatedLocation = data.location !== undefined ? data.location : event.location;
    const updatedEventTime = data.event_time !== undefined ? data.event_time : event.event_time;

    if (!updatedTitle || !updatedLocation || !updatedEventTime) {
      throw new ValidationError('Title, location, and event time cannot be empty');
    }

    return eventRepository.update(eventId, {
      title: updatedTitle,
      description: updatedDescription,
      location: updatedLocation,
      event_time: updatedEventTime
    });
  },

  
  async deleteEvent(eventId: number, userId: number): Promise<boolean> {
    const event = await eventRepository.findById(eventId);
    if (!event) {
      throw new NotFoundError('Event not found');
    }

    
    if (event.created_by !== userId) {
      throw new ForbiddenError('You are not authorized to delete this event');
    }

    return eventRepository.remove(eventId);
  }
};

export default eventService;
