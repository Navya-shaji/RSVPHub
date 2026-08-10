-- Why the unique constraint and the ON DELETE CASCADE choices were made:
--
-- 1. UNIQUE(event_id, user_id) Constraint:
--    This ensures that each user has at most one RSVP record per event.
--    Without this constraint, a user could RSVP multiple times to the same event, causing duplicate data.
--    By adding this constraint, we prevent duplication, and changing a user's RSVP status (e.g. from 'maybe' to 'going')
--    can be handled as an UPDATE query rather than inserting a new row.
--
-- 2. ON DELETE CASCADE Constraints:
--    - For events (created_by REFERENCES users(id) ON DELETE CASCADE):
--      If a user is deleted from the system, all events organized/created by that user are also deleted automatically.
--      This prevents orphaned events with invalid owner references.
--    - For rsvps (event_id REFERENCES events(id) ON DELETE CASCADE):
--      If an event is deleted, all RSVPs associated with that event are deleted. This avoids keeping obsolete RSVP records.
--      for non-existent events.
--    - For rsvps (user_id REFERENCES users(id) ON DELETE CASCADE):
--      If a user is deleted, all of their RSVPs to any event are also deleted. This keeps the database clean of dead references.

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255),
  event_time DATETIME NOT NULL,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS rsvps (
  id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  user_id INT NOT NULL,
  status ENUM('going', 'maybe', 'declined') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_event_user (event_id, user_id),
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
