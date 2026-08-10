import eventRepository from '../repositories/eventRepository';
import rsvpRepository from '../repositories/rsvpRepository';
import { CreateEventInput, UpdateEventInput, EventWithCreator } from '../types';

// Custom Error Classes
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
  /**
   * List all events, optionally matching search terms in title or location.
   * @param search 
   * @returns 
   */
  async listEvents(search?: string): Promise<EventWithCreator[]> {
    return eventRepository.findAll({ search });
  },

  /**
   * Get an event details by ID, including its RSVP attendees list.
   * @param id 
   * @returns 
   */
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

  /**
   * Create a new event with validation on required parameters.
   * @param userId 
   * @param data 
   * @returns 
   */
  async createEvent(userId: number, data: Partial<CreateEventInput>): Promise<EventWithCreator | null> {
    if (!data.title || !data.location || !data.event_time) {
      throw new ValidationError('Title, location, and event time are required');
    }

    return eventRepository.create({
      title: data.title,
      description: data.description || null,
      location: data.location,
      event_time: data.event_time,
      created_by: userId
    });
  },

  /**
   * Update an event after validating ownership on the server side.
   * @param eventId 
   * @param userId 
   * @param data 
   * @returns 
   */
  async updateEvent(eventId: number, userId: number, data: Partial<UpdateEventInput>): Promise<EventWithCreator | null> {
    const event = await eventRepository.findById(eventId);
    if (!event) {
      throw new NotFoundError('Event not found');
    }

    // Ownership check enforced server-side specifically so it can't be bypassed by calling the API directly (curl/Postman) even if the UI hides the buttons.
    if (event.created_by !== userId) {
      throw new ForbiddenError('You are not authorized to update this event');
    }

    // Merge changes with existing values to support partial updates cleanly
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

  /**
   * Delete an event after validating ownership on the server side.
   * @param eventId 
   * @param userId 
   * @returns 
   */
  async deleteEvent(eventId: number, userId: number): Promise<boolean> {
    const event = await eventRepository.findById(eventId);
    if (!event) {
      throw new NotFoundError('Event not found');
    }

    // Ownership check enforced server-side specifically so it can't be bypassed by calling the API directly (curl/Postman) even if the UI hides the buttons.
    if (event.created_by !== userId) {
      throw new ForbiddenError('You are not authorized to delete this event');
    }

    return eventRepository.remove(eventId);
  }
};

export default eventService;
