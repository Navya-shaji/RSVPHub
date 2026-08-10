import rsvpRepository from '../repositories/rsvpRepository';
import eventRepository from '../repositories/eventRepository';
import { ValidationError, NotFoundError } from './eventService';
import { RSVP, RSVPWithUser, RSVPStatus } from '../types';

const rsvpService = {
  /**
   * Set or update RSVP status for a specific event and user.
   * Validates status input and checks if event exists.
   * @param eventId 
   * @param userId 
   * @param status 
   * @returns 
   */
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

  /**
   * Get list of attendees for an event.
   * Verifies the event exists before querying attendees.
   * @param eventId 
   * @returns 
   */
  async getAttendees(eventId: number): Promise<RSVPWithUser[]> {
    const event = await eventRepository.findById(eventId);
    if (!event) {
      throw new NotFoundError('Event not found');
    }

    return rsvpRepository.findByEvent(eventId);
  }
};

export default rsvpService;
