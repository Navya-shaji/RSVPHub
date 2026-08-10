import { Request, Response, NextFunction } from 'express';
import rsvpService from '../services/rsvpService';
import { AuthenticatedRequest } from '../middleware/authenticate';
import { ValidationError } from '../services/eventService';

const rsvpController = {
  /**
   * Set or update RSVP status for an event.
   * Enforces status parameters and extracts logged-in userId.
   * @param req 
   * @param res 
   * @param next 
   */
  async setRsvp(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const eventId = parseInt(req.params.id, 10);
      if (isNaN(eventId)) {
        throw new ValidationError('Invalid event ID format');
      }
      const userId = req.user?.id;
      if (!userId) {
        throw new ValidationError('User identification is missing');
      }
      const { status } = req.body;
      const rsvp = await rsvpService.setRsvp(eventId, userId, status);
      return res.status(200).json(rsvp);
    } catch (error) {
      next(error);
    }
  },

  /**
   * Retrieve list of attendees/RSVPs for a given event.
   * @param req 
   * @param res 
   * @param next 
   */
  async getAttendees(req: Request, res: Response, next: NextFunction) {
    try {
      const eventId = parseInt(req.params.id, 10);
      if (isNaN(eventId)) {
        throw new ValidationError('Invalid event ID format');
      }
      const attendees = await rsvpService.getAttendees(eventId);
      return res.status(200).json(attendees);
    } catch (error) {
      next(error);
    }
  }
};

export default rsvpController;
