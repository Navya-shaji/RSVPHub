import db from '../config/db';
import { RSVP, RSVPWithUser, RSVPStatus } from '../types';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

interface RSVPRow extends RowDataPacket, RSVP {}
interface RSVPWithUserRow extends RowDataPacket, RSVPWithUser {}

const rsvpRepository = {
  /**
   * Find an RSVP record by event ID and user ID.
   * @param eventId 
   * @param userId 
   * @returns 
   */
  async findByEventAndUser(eventId: number, userId: number): Promise<RSVP | null> {
    const [rows] = await db.query<RSVPRow[]>(
      'SELECT id, event_id, user_id, status, created_at, updated_at FROM rsvps WHERE event_id = ? AND user_id = ?',
      [eventId, userId]
    );
    return rows[0] || null;
  },

  /**
   * Find all RSVPs for a given event, joined with the users table to get the user's name.
   * Ordered by updated_at descending.
   * @param eventId 
   * @returns 
   */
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

  /**
   * Insert or update an RSVP record.
   * Uses ON DUPLICATE KEY UPDATE status = VALUES(status) to ensure idempotency.
   * @param eventId 
   * @param userId 
   * @param status 
   * @returns The upserted RSVP record
   */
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
