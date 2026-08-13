import rsvpRepository from '../repositories/rsvpRepository';
import eventRepository from '../repositories/eventRepository';
import { ValidationError, NotFoundError } from './eventService';
import { RSVP, RSVPWithUser, RSVPStatus } from '../types';

const rsvpService = {
  
  async setRsvp(eventId: number, userId: number, status: string): Promise<RSVP | null> {
    const validStatuses: RSVPStatus[] = ['going', 'maybe', 'declined'];
    if (!validStatuses.includes(status as RSVPStatus)) {
      throw new ValidationError("Status must be one of 'going', 'maybe', or 'declined'");
    }

    const event = await eventRepository.findById(eventId);
    if (!event) {
      throw new NotFoundError('Event not found');
    }

    return rsvpRepository.upsert(eventId, userId, status as RSVPStatus);
  },

  
  async getAttendees(eventId: number): Promise<RSVPWithUser[]> {
    const event = await eventRepository.findById(eventId);
    if (!event) {
      throw new NotFoundError('Event not found');
    }

    return rsvpRepository.findByEvent(eventId);
  }
};

export default rsvpService;
