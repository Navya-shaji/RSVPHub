import React from 'react';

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

interface EventCardProps {
  event: Event;
  user: User | null;
  onEdit: (event: Event) => void;
  onDelete: (eventId: number) => void;
  onViewAttendees: (event: Event) => void;
  onSetRsvp: (eventId: number, status: 'going' | 'maybe' | 'declined') => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  user,
  onEdit,
  onDelete,
  onViewAttendees,
  onSetRsvp
}) => {
  const isCreator = user && event.created_by === user.id;
  const formattedTime = new Date(event.event_time).toLocaleString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 shadow-sm transition flex flex-col justify-between gap-6">
      <div>
        <div className="flex justify-between items-start gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">{event.title}</h3>
            <span className="text-xs text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md font-semibold inline-block mt-1.5">{formattedTime}</span>
          </div>

          {}
          {isCreator && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onEdit(event)}
                className="p-1.5 text-slate-400 hover:text-black hover:bg-slate-100 rounded-lg transition"
                title="Edit Meetup"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(event.id)}
                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-slate-100 rounded-lg transition"
                title="Delete Meetup"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <p className="text-slate-600 text-sm mt-3.5 leading-relaxed">{event.description || 'No description provided.'}</p>
        
        <div className="flex flex-wrap gap-4 mt-6 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span>{event.location || 'Online'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            <span>Organized by <strong className="text-slate-700">{event.creator_name}</strong></span>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {}
        <button
          onClick={() => onViewAttendees(event)}
          className="text-xs text-slate-700 hover:text-black font-semibold text-left transition flex items-center gap-1 hover:underline"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-500" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
          </svg>
          View RSVP List & Attendees
        </button>

        {}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 mr-2 font-medium">Your RSVP:</span>
          <button
            onClick={() => onSetRsvp(event.id, 'going')}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 transition"
          >
            Going
          </button>
          <button
            onClick={() => onSetRsvp(event.id, 'maybe')}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 transition"
          >
            Maybe
          </button>
          <button
            onClick={() => onSetRsvp(event.id, 'declined')}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 transition"
          >
            Declined
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
