import { Request } from 'express';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        email: string;
      };
    }
  }
}

export interface User {
  id: number;
  name: string | null;
  email: string;
  password_hash: string | null;
  created_at: Date;
}

export type UserWithoutPassword = Omit<User, 'password_hash'>;

export interface Event {
  id: number;
  title: string;
  description: string | null;
  location: string | null;
  event_time: Date;
  created_by: number;
  created_at: Date;
  updated_at: Date;
}

export interface EventWithCreator extends Event {
  creator_name: string;
}

export interface CreateEventInput {
  title: string;
  description?: string | null;
  location?: string | null;
  event_time: string | Date;
  created_by: number;
}

export interface UpdateEventInput {
  title: string;
  description?: string | null;
  location?: string | null;
  event_time: string | Date;
}

export type RSVPStatus = 'going' | 'maybe' | 'declined';

export interface RSVP {
  id: number;
  event_id: number;
  user_id: number;
  status: RSVPStatus;
  created_at: Date;
  updated_at: Date;
}

export interface RSVPWithUser extends RSVP {
  name: string; // The joined user's name
}
