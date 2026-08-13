import db from '../config/db';
import { RSVP, RSVPWithUser, RSVPStatus } from '../types';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

interface RSVPRow extends RowDataPacket, RSVP {}
interface RSVPWithUserRow extends RowDataPacket, RSVPWithUser {}

const rsvpRepository = {
  
  async findByEventAndUser(eventId: number, userId: number): Promise<RSVP | null> {
    const [rows] = await db.query<RSVPRow[]>(
      'SELECT id, event_id, user_id, status, created_at, updated_at FROM rsvps WHERE event_id = ? AND user_id = ?',
      [eventId, userId]
    );
    return rows[0] || null;
  },

  
  async findByEvent(eventId: number): Promise<RSVPWithUser[]> {
    const [rows] = await db.query<RSVPWithUserRow[]>(
      `SELECT 
        r.id, 
        r.event_id, 
        r.user_id, 
        r.status, 
        r.created_at, 
        r.updated_at, 
        u.name AS name
       FROM rsvps r
       JOIN users u ON r.user_id = u.id
       WHERE r.event_id = ?
       ORDER BY r.updated_at DESC`,
      [eventId]
    );
    return rows;
  },

  
  async upsert(eventId: number, userId: number, status: RSVPStatus): Promise<RSVP | null> {
    await db.query<ResultSetHeader>(
      `INSERT INTO rsvps (event_id, user_id, status)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE status = VALUES(status)`,
      [eventId, userId, status]
    );
    return this.findByEventAndUser(eventId, userId);
  }
};

export default rsvpRepository;
