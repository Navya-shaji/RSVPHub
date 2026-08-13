import { Request, Response, NextFunction } from 'express';
import eventService, { ValidationError } from '../services/eventService';
import { AuthenticatedRequest } from '../middleware/authenticate';

const eventController = {
  
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const search = req.query.search as string | undefined;
      const events = await eventService.listEvents(search);
      return res.status(200).json(events);
    } catch (error) {
      next(error);
    }
  },

  
  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        throw new ValidationError('Invalid event ID format');
      }
      const event = await eventService.getEventWithAttendees(id);
      return res.status(200).json(event);
    } catch (error) {
      next(error);
    }
  },

  
  async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new ValidationError('User identification is missing');
      }
      const newEvent = await eventService.createEvent(userId, req.body);
      return res.status(201).json(newEvent);
    } catch (error) {
      next(error);
    }
  },

  
  async update(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const eventId = parseInt(req.params.id, 10);
      if (isNaN(eventId)) {
        throw new ValidationError('Invalid event ID format');
      }
      const userId = req.user?.id;
      if (!userId) {
        throw new ValidationError('User identification is missing');
      }
      const updatedEvent = await eventService.updateEvent(eventId, userId, req.body);
      return res.status(200).json(updatedEvent);
    } catch (error) {
      next(error);
    }
  },

  
  async remove(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const eventId = parseInt(req.params.id, 10);
      if (isNaN(eventId)) {
        throw new ValidationError('Invalid event ID format');
      }
      const userId = req.user?.id;
      if (!userId) {
        throw new ValidationError('User identification is missing');
      }
      await eventService.deleteEvent(eventId, userId);
      return res.status(204).end();
    } catch (error) {
      next(error);
    }
  }
};

export default eventController;
