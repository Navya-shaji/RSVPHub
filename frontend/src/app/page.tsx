'use client';

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import EventCard from '../components/EventCard';
import dynamic from 'next/dynamic';

const CreateEventModal = dynamic(() => import('../components/CreateEventModal'), { ssr: false });
const EditEventModal = dynamic(() => import('../components/EditEventModal'), { ssr: false });
const AttendeesModal = dynamic(() => import('../components/AttendeesModal'), { ssr: false });
const NotificationPopup = dynamic(() => import('../components/NotificationPopup'), { ssr: false });
const ConfirmPopup = dynamic(() => import('../components/ConfirmPopup'), { ssr: false });


const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
const API_URL = rawApiUrl.endsWith('/') ? rawApiUrl.slice(0, -1) : rawApiUrl;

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
  
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAttendeesModal, setShowAttendeesModal] = useState(false);

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [attendees, setAttendees] = useState<Attendee[]>([]);

  
  const [createTitle, setCreateTitle] = useState('');
  const [createDesc, setCreateDesc] = useState('');
  const [createLoc, setCreateLoc] = useState('');
  const [createTime, setCreateTime] = useState('');

  
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editLoc, setEditLoc] = useState('');
  const [editTime, setEditTime] = useState('');

  // Notification States
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Confirmation States
  const [confirmMsg, setConfirmMsg] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<(() => void) | null>(null);

  const triggerConfirm = (msg: string, action: () => void) => {
    setConfirmMsg(msg);
    setConfirmAction(() => action);
  };

  
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  
  useEffect(() => {
    fetchEvents();
  }, [search]);

  
  const triggerError = (msg: string) => {
    setErrorMsg(msg);
  };

  const triggerSuccess = (msg: string) => {
    setSuccessMsg(msg);
  };

  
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

  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      triggerError('Please enter both email and password');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(loginEmail)) {
      triggerError('Please enter a valid email address');
      return;
    }

    if (loginPassword.length < 6) {
      triggerError('Password must be at least 6 characters long');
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

  
  const handleLogout = () => {
    triggerConfirm('Are you sure you want to log out?', () => {
      setUser(null);
      setToken(null);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      triggerSuccess('Logged out successfully');
      setConfirmMsg(null);
      setConfirmAction(null);
    });
  };

  
  const handleQuickLogin = (email: string) => {
    setLoginEmail(email);
    setLoginPassword('password123');
  };

  
  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();

    const date = createTime ? createTime.split('T')[0] : '';
    const time = createTime && createTime.includes('T') ? createTime.split('T')[1] : '';

    if (!createTitle.trim()) {
      triggerError('Title is required');
      return;
    }

    if (!createLoc.trim()) {
      triggerError('Location is required');
      return;
    }

    if (!date) {
      triggerError('Event Date is required');
      return;
    }

    if (!time) {
      triggerError('Event Time is required');
      return;
    }

    if (createTitle.trim().length < 3) {
      triggerError('Title must be at least 3 characters long');
      return;
    }

    if (createLoc.trim().length < 3) {
      triggerError('Location must be at least 3 characters long');
      return;
    }

    if (createDesc && createDesc.length > 500) {
      triggerError('Description cannot exceed 500 characters');
      return;
    }

    const createDateVal = new Date(createTime);
    if (isNaN(createDateVal.getTime())) {
      triggerError('Invalid event date/time');
      return;
    }

    if (createDateVal.getTime() < Date.now() - 60000) {
      triggerError('Event time cannot be in the past');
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
      
      setCreateTitle('');
      setCreateDesc('');
      setCreateLoc('');
      setCreateTime('');

      fetchEvents();
    } catch (err: any) {
      triggerError(err.message || 'Error creating event');
    }
  };

  
  const openEditModal = (event: Event) => {
    setSelectedEvent(event);
    setEditTitle(event.title);
    setEditDesc(event.description || '');
    setEditLoc(event.location || '');
    
    
    const date = new Date(event.event_time);
    const formattedDate = date.toISOString().slice(0, 16);
    setEditTime(formattedDate);

    setShowEditModal(true);
  };

  
  const handleUpdateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    const date = editTime ? editTime.split('T')[0] : '';
    const time = editTime && editTime.includes('T') ? editTime.split('T')[1] : '';

    if (!editTitle.trim()) {
      triggerError('Title is required');
      return;
    }

    if (!editLoc.trim()) {
      triggerError('Location is required');
      return;
    }

    if (!date) {
      triggerError('Event Date is required');
      return;
    }

    if (!time) {
      triggerError('Event Time is required');
      return;
    }

    if (editTitle.trim().length < 3) {
      triggerError('Title must be at least 3 characters long');
      return;
    }

    if (editLoc.trim().length < 3) {
      triggerError('Location must be at least 3 characters long');
      return;
    }

    if (editDesc && editDesc.length > 500) {
      triggerError('Description cannot exceed 500 characters');
      return;
    }

    const editDateVal = new Date(editTime);
    if (isNaN(editDateVal.getTime())) {
      triggerError('Invalid event date/time');
      return;
    }

    if (editDateVal.getTime() < Date.now() - 60000) {
      triggerError('Event time cannot be in the past');
      return;
    }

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

  
  const handleDeleteEvent = (eventId: number) => {
    triggerConfirm('Are you sure you want to delete this event?', async () => {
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
        setConfirmMsg(null);
        setConfirmAction(null);
      } catch (err: any) {
        triggerError(err.message || 'Error deleting event');
        setConfirmMsg(null);
        setConfirmAction(null);
      }
    });
  };

  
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
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Pop-up Notifications */}
      {errorMsg && (
        <NotificationPopup
          type="error"
          message={errorMsg}
          onClose={() => setErrorMsg(null)}
        />
      )}
      
      {successMsg && (
        <NotificationPopup
          type="success"
          message={successMsg}
          onClose={() => setSuccessMsg(null)}
        />
      )}

      {}
      <Header user={user} onLogout={handleLogout} />

      {}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        
        {}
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

        {}
        <div className="flex-1 flex flex-col gap-6">
          
          {}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-sm">
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events by title or location..."
                className="w-full bg-white border border-slate-350 rounded-xl pl-11 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-black transition"
              />
            </div>
            
            <button
              onClick={fetchEvents}
              className="px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-sm font-semibold rounded-xl transition text-slate-700 shadow-sm"
            >
              Refresh
            </button>
          </div>

          {}
          {loading ? (
            <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl flex flex-col items-center gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-full border-2 border-black border-t-transparent animate-spin"></div>
              <span className="text-slate-500 text-sm">Fetching meetup events...</span>
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <p className="text-slate-600 text-sm mb-2 font-medium">No meetup events found.</p>
              <p className="text-xs text-slate-400">Host a new event or refine your search query.</p>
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

      {}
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

      {}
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

      {}
      {showAttendeesModal && selectedEvent && (
        <AttendeesModal
          onClose={() => setShowAttendeesModal(false)}
          event={selectedEvent}
          attendees={attendees}
        />
      )}

      {confirmMsg !== null && confirmAction !== null && (
        <ConfirmPopup
          message={confirmMsg}
          onConfirm={confirmAction}
          onCancel={() => {
            setConfirmMsg(null);
            setConfirmAction(null);
          }}
        />
      )}

      {}
      <footer className="border-t border-slate-200 py-8 bg-white text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} RSVPHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
