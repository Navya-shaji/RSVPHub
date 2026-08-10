'use client';

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import EventCard from '../components/EventCard';
import CreateEventModal from '../components/CreateEventModal';
import EditEventModal from '../components/EditEventModal';
import AttendeesModal from '../components/AttendeesModal';

// API Base URL
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

interface User {
  id: number;
  name: string;
  email: string;
}

interface Event {
  id: number;
  title: string;
  description: string | null;
  location: string | null;
  event_time: string;
  created_by: number;
  created_at: string;
  updated_at: string;
  creator_name: string;
}

interface Attendee {
  id: number;
  event_id: number;
  user_id: number;
  status: 'going' | 'maybe' | 'declined';
  created_at: string;
  updated_at: string;
  name: string;
}

export default function Home() {
  // Authentication State
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Form states for login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Events State
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  // Modal & Form States
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAttendeesModal, setShowAttendeesModal] = useState(false);

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [attendees, setAttendees] = useState<Attendee[]>([]);

  // Create Event Form
  const [createTitle, setCreateTitle] = useState('');
  const [createDesc, setCreateDesc] = useState('');
  const [createLoc, setCreateLoc] = useState('');
  const [createTime, setCreateTime] = useState('');

  // Edit Event Form
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editLoc, setEditLoc] = useState('');
  const [editTime, setEditTime] = useState('');

  // Notification States
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Load auth state from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Fetch events when search or token changes
  useEffect(() => {
    fetchEvents();
  }, [search]);

  // Alert handler helpers
  const triggerError = (msg: string) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(null), 5000);
  };

  const triggerSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 5000);
  };

  // Fetch Events API call
  const fetchEvents = async () => {
    setLoading(true);
    try {
      const queryParams = search ? `?search=${encodeURIComponent(search)}` : '';
      const response = await fetch(`${API_URL}/api/events${queryParams}`);
      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }
      const data = await response.json();
      setEvents(data);
    } catch (err: any) {
      triggerError(err.message || 'Error fetching events');
    } finally {
      setLoading(false);
    }
  };

  // Login API Call
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      triggerError('Please enter both email and password');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      setLoginEmail('');
      setLoginPassword('');
      triggerSuccess(`Welcome back, ${data.user.name}!`);
    } catch (err: any) {
      triggerError(err.message || 'Login failed');
    }
  };

  // Logout Handler
  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    triggerSuccess('Logged out successfully');
  };

  // Helper to pre-select users for quick testing
  const handleQuickLogin = (email: string) => {
    setLoginEmail(email);
    setLoginPassword('password123');
  };

  // Create Event API Call
  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createTitle || !createLoc || !createTime) {
      triggerError('Title, Location, and Event Time are required');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: createTitle,
          description: createDesc || null,
          location: createLoc,
          event_time: createTime
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create event');
      }

      triggerSuccess('Event created successfully!');
      setShowCreateModal(false);
      // Reset forms
      setCreateTitle('');
      setCreateDesc('');
      setCreateLoc('');
      setCreateTime('');

      fetchEvents();
    } catch (err: any) {
      triggerError(err.message || 'Error creating event');
    }
  };

  // Open Edit Modal
  const openEditModal = (event: Event) => {
    setSelectedEvent(event);
    setEditTitle(event.title);
    setEditDesc(event.description || '');
    setEditLoc(event.location || '');
    
    // Format date for datetime-local input: YYYY-MM-DDTHH:MM
    const date = new Date(event.event_time);
    const formattedDate = date.toISOString().slice(0, 16);
    setEditTime(formattedDate);

    setShowEditModal(true);
  };

  // Update Event API Call
  const handleUpdateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    try {
      const response = await fetch(`${API_URL}/api/events/${selectedEvent.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: editTitle,
          description: editDesc || null,
          location: editLoc,
          event_time: editTime
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update event');
      }

      triggerSuccess('Event updated successfully!');
      setShowEditModal(false);
      fetchEvents();
    } catch (err: any) {
      triggerError(err.message || 'Error updating event');
    }
  };

  // Delete Event API Call
  const handleDeleteEvent = async (eventId: number) => {
    if (!confirm('Are you sure you want to delete this event?')) return;

    try {
      const response = await fetch(`${API_URL}/api/events/${eventId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to delete event');
      }

      triggerSuccess('Event deleted successfully.');
      fetchEvents();
    } catch (err: any) {
      triggerError(err.message || 'Error deleting event');
    }
  };

  // RSVP Setter API Call
  const handleSetRsvp = async (eventId: number, status: 'going' | 'maybe' | 'declined') => {
    if (!token) {
      triggerError('Please log in to RSVP for events');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/events/${eventId}/rsvp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit RSVP');
      }

      triggerSuccess(`RSVP status updated to "${status}"`);
      fetchEvents();
    } catch (err: any) {
      triggerError(err.message || 'RSVP failed');
    }
  };

  // Fetch Attendees API Call
  const viewAttendees = async (event: Event) => {
    setSelectedEvent(event);
    setShowAttendeesModal(true);
    setAttendees([]);

    try {
      const response = await fetch(`${API_URL}/api/events/${event.id}/rsvps`);
      if (!response.ok) {
        throw new Error('Failed to load attendees');
      }
      const data = await response.json();
      setAttendees(data);
    } catch (err: any) {
      triggerError(err.message || 'Failed to load attendees');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Alert Notifications */}
      {errorMsg && (
        <div className="fixed top-4 right-4 z-50 bg-red-950 border border-red-800 text-red-200 px-4 py-3 rounded-lg shadow-xl max-w-sm transition-all duration-300">
          <div className="flex items-center">
            <span className="font-semibold mr-2">Error:</span>
            <span>{errorMsg}</span>
          </div>
        </div>
      )}
      
      {successMsg && (
        <div className="fixed top-4 right-4 z-50 bg-emerald-950 border border-emerald-800 text-emerald-200 px-4 py-3 rounded-lg shadow-xl max-w-sm transition-all duration-300">
          <div className="flex items-center">
            <span className="font-semibold mr-2">Success:</span>
            <span>{successMsg}</span>
          </div>
        </div>
      )}

      {/* Header component */}
      <Header user={user} onLogout={handleLogout} />

      {/* Main Workspace Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar component */}
        <Sidebar
          user={user}
          onLogin={handleLogin}
          loginEmail={loginEmail}
          setLoginEmail={setLoginEmail}
          loginPassword={loginPassword}
          setLoginPassword={setLoginPassword}
          onQuickLogin={handleQuickLogin}
          onOpenCreateModal={() => setShowCreateModal(true)}
        />

        {/* Right column: Search & Events list */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* Search bar and Filters */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events by title or location..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-600 transition"
              />
            </div>
            
            <button
              onClick={fetchEvents}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-sm font-semibold rounded-xl transition text-slate-200"
            >
              Refresh
            </button>
          </div>

          {/* Events List */}
          {loading ? (
            <div className="text-center py-20 bg-slate-900/50 border border-slate-900 rounded-2xl flex flex-col items-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin"></div>
              <span className="text-slate-400 text-sm">Fetching meetup events...</span>
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-20 bg-slate-900/50 border border-slate-900 rounded-2xl">
              <p className="text-slate-400 text-sm mb-2">No meetup events found.</p>
              <p className="text-xs text-slate-500">Host a new event or refine your search query.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  user={user}
                  onEdit={openEditModal}
                  onDelete={handleDeleteEvent}
                  onViewAttendees={viewAttendees}
                  onSetRsvp={handleSetRsvp}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal: Host/Create Meetup Event */}
      {showCreateModal && (
        <CreateEventModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateEvent}
          title={createTitle}
          setTitle={setCreateTitle}
          description={createDesc}
          setDescription={setCreateDesc}
          location={createLoc}
          setLocation={setCreateLoc}
          eventTime={createTime}
          setEventTime={setCreateTime}
        />
      )}

      {/* Modal: Edit Meetup Event */}
      {showEditModal && selectedEvent && (
        <EditEventModal
          onClose={() => setShowEditModal(false)}
          onSubmit={handleUpdateEvent}
          title={editTitle}
          setTitle={setEditTitle}
          description={editDesc}
          setDescription={setEditDesc}
          location={editLoc}
          setLocation={setEditLoc}
          eventTime={editTime}
          setEventTime={setEditTime}
        />
      )}

      {/* Modal: View Attendees / RSVP List */}
      {showAttendeesModal && selectedEvent && (
        <AttendeesModal
          onClose={() => setShowAttendeesModal(false)}
          event={selectedEvent}
          attendees={attendees}
        />
      )}

      {/* Footer Area */}
      <footer className="border-t border-slate-900 py-8 bg-slate-950 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} RSVPHub. All rights reserved.</p>
          <div className="flex justify-center gap-4 text-slate-400">
            <span>Built with Next.js, Express, and MySQL</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
