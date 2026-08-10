import { Router } from 'express';
import eventController from '../controllers/eventController';
import rsvpController from '../controllers/rsvpController';
import authenticate from '../middleware/authenticate';

const router = Router();

// Public Routes
router.get('/', eventController.list);
router.get('/:id', eventController.getOne);
router.get('/:id/rsvps', rsvpController.getAttendees);

// Protected Routes (requires token validation)
router.post('/', authenticate, eventController.create);
router.put('/:id', authenticate, eventController.update);
router.delete('/:id', authenticate, eventController.remove);
router.post('/:id/rsvp', authenticate, rsvpController.setRsvp);

export default router;
