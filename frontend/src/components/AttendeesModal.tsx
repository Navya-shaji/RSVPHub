import React from 'react';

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
  name: string; // Attendee name
}

interface AttendeesModalProps {
  onClose: () => void;
  event: Event;
  attendees: Attendee[];
}

export const AttendeesModal: React.FC<AttendeesModalProps> = ({
  onClose,
  event,
  attendees
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-bold text-white">Attendee List</h2>
            <p className="text-xs text-slate-400 mt-0.5">RSVPs for &quot;{event.title}&quot;</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto pr-1 flex flex-col gap-2.5">
          {attendees.length === 0 ? (
            <p className="text-center py-8 text-xs text-slate-450">No attendees have RSVP&apos;d yet.</p>
          ) : (
            attendees.map((attendee) => {
              let statusBadgeColor = 'bg-slate-950 text-slate-400 border border-slate-850';
              if (attendee.status === 'going') {
                statusBadgeColor = 'bg-emerald-950 text-emerald-350 border border-emerald-900';
              } else if (attendee.status === 'maybe') {
                statusBadgeColor = 'bg-amber-950 text-amber-350 border border-amber-900';
              } else if (attendee.status === 'declined') {
                statusBadgeColor = 'bg-red-950 text-red-350 border border-red-900';
              }

              return (
                <div
                  key={attendee.id}
                  className="bg-slate-950 border border-slate-850 px-4 py-2.5 rounded-xl flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center text-[10px] font-semibold text-slate-400 border border-slate-800">
                      {attendee.name.charAt(0)}
                    </div>
                    <span className="text-xs font-semibold text-slate-200">{attendee.name}</span>
                  </div>

                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${statusBadgeColor}`}>
                    {attendee.status}
                  </span>
                </div>
              );
            })
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-2 rounded-xl text-xs transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default AttendeesModal;
