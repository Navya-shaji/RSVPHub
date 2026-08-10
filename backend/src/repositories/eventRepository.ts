import db from '../config/db';
import { EventWithCreator, CreateEventInput, UpdateEventInput } from '../types';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

interface EventWithCreatorRow extends RowDataPacket, EventWithCreator {}

const eventRepository = {
  /**
   * Find all events, optionally filtered by a search query.
   * Joins with users to get creator_name and orders by event_time.
   * @param filter 
   * @returns 
   */
  async findAll({ search }: { search?: string } = {}): Promise<EventWithCreator[]> {
    let sql = `
      SELECT 
        e.id, 
        e.title, 
        e.description, 
        e.location, 
        e.event_time, 
        e.created_by, 
        e.created_at, 
        e.updated_at, 
        u.name AS creator_name
      FROM events e
      JOIN users u ON e.created_by = u.id
    `;
    const params: string[] = [];

    if (search && typeof search === 'string' && search.trim() !== '') {
      sql += ' WHERE e.title LIKE ? OR e.location LIKE ?';
      const searchPattern = `%${search.trim()}%`;
      params.push(searchPattern, searchPattern);
    }

    sql += ' ORDER BY e.event_time ASC';

    const [rows] = await db.query<EventWithCreatorRow[]>(sql, params);
    return rows;
  },

  /**
   * Find a single event by its ID.
   * Joins with users to get creator_name.
   * @param id 
   * @returns 
   */
  async findById(id: number): Promise<EventWithCreator | null> {
    const [rows] = await db.query<EventWithCreatorRow[]>(
      `SELECT 
        e.id, 
        e.title, 
        e.description, 
        e.location, 
        e.event_time, 
        e.created_by, 
        e.created_at, 
        e.updated_at, 
        u.name AS creator_name
       FROM events e
       JOIN users u ON e.created_by = u.id
       WHERE e.id = ?`,
      [id]
    );
    return rows[0] || null;
  },

  /**
   * Create a new event.
   * @param eventData 
   * @returns 
   */
  async create({ title, description, location, event_time, created_by }: CreateEventInput): Promise<EventWithCreator | null> {
    const [result] = await db.query<ResultSetHeader>(
      'INSERT INTO events (title, description, location, event_time, created_by) VALUES (?, ?, ?, ?, ?)',
      [title, description || null, location || null, event_time, created_by]
    );
    return this.findById(result.insertId);
  },

  /**
   * Update an existing event by ID.
   * @param id 
   * @param eventData 
   * @returns 
   */
  async update(id: number, { title, description, location, event_time }: UpdateEventInput): Promise<EventWithCreator | null> {
    await db.query<ResultSetHeader>(
      'UPDATE events SET title = ?, description = ?, location = ?, event_time = ? WHERE id = ?',
      [title, description || null, location || null, event_time, id]
    );
    return this.findById(id);
  },

  /**
   * Remove an event by ID.
   * @param id 
   * @returns 
   */
  async remove(id: number): Promise<boolean> {
    const [result] = await db.query<ResultSetHeader>('DELETE FROM events WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

export default eventRepository;
