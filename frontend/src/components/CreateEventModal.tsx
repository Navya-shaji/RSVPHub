import React from 'react';

interface CreateEventModalProps {
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  title: string;
  setTitle: (val: string) => void;
  description: string;
  setDescription: (val: string) => void;
  location: string;
  setLocation: (val: string) => void;
  eventTime: string;
  setEventTime: (val: string) => void;
}

export const CreateEventModal: React.FC<CreateEventModalProps> = ({
  onClose,
  onSubmit,
  title,
  setTitle,
  description,
  setDescription,
  location,
  setLocation,
  eventTime,
  setEventTime
}) => {
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const dateVal = String(now.getDate()).padStart(2, '0');
  const todayStr = `${year}-${month}-${dateVal}`;

  const selectedDate = eventTime ? eventTime.split('T')[0] : '';
  const isToday = selectedDate === todayStr;
  const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters long';
    }

    if (!location.trim()) {
      newErrors.location = 'Location is required';
    } else if (location.trim().length < 3) {
      newErrors.location = 'Location must be at least 3 characters long';
    }

    if (description && description.length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }

    const datePart = eventTime ? eventTime.split('T')[0] : '';
    const timePart = eventTime && eventTime.includes('T') ? eventTime.split('T')[1] : '';

    if (!datePart) {
      newErrors.date = 'Event Date is required';
    }
    if (!timePart) {
      newErrors.time = 'Event Time is required';
    }

    if (datePart && timePart) {
      const selectedDateTime = new Date(`${datePart}T${timePart}`);
      if (isNaN(selectedDateTime.getTime())) {
        newErrors.date = 'Invalid date/time format';
      } else if (selectedDateTime.getTime() < Date.now() - 60000) {
        newErrors.time = 'Event time cannot be in the past';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit(e);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg p-6 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">Host Meetup Event</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Node.js Hackathon"
              className={`w-full bg-white border ${errors.title ? 'border-red-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-black transition`}
            />
            {errors.title && (
              <span className="text-red-500 text-xs mt-1 block font-medium">{errors.title}</span>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell people what the event is about..."
              rows={3}
              className={`w-full bg-white border ${errors.description ? 'border-red-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-black transition`}
            />
            {errors.description && (
              <span className="text-red-500 text-xs mt-1 block font-medium">{errors.description}</span>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Location *</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Innovation Hub Room C"
              className={`w-full bg-white border ${errors.location ? 'border-red-500' : 'border-slate-300'} rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-black transition`}
            />
            {errors.location && (
              <span className="text-red-500 text-xs mt-1 block font-medium">{errors.location}</span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Event Date *</label>
              <input
                type="date"
                min={todayStr}
                value={eventTime ? eventTime.split('T')[0] : ''}
                onChange={(e) => {
                  const date = e.target.value;
                  const time = eventTime && eventTime.includes('T') ? eventTime.split('T')[1] : '';
                  setEventTime(date ? `${date}T${time}` : '');
                }}
                className={`w-full bg-white border-2 ${errors.date ? 'border-red-500' : 'border-black'} rounded-xl px-3.5 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black transition font-medium`}
              />
              {errors.date && (
                <span className="text-red-500 text-xs mt-1 block font-medium">{errors.date}</span>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Event Time *</label>
              <input
                type="time"
                min={isToday ? currentTimeStr : undefined}
                value={eventTime && eventTime.includes('T') ? eventTime.split('T')[1] : ''}
                onChange={(e) => {
                  const time = e.target.value;
                  const date = eventTime ? eventTime.split('T')[0] : '';
                  setEventTime(date ? `${date}T${time}` : `T${time}`);
                }}
                className={`w-full bg-white border-2 ${errors.time ? 'border-red-500' : 'border-black'} rounded-xl px-3.5 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black transition font-medium`}
              />
              {errors.time && (
                <span className="text-red-500 text-xs mt-1 block font-medium">{errors.time}</span>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-slate-200 text-slate-650 hover:bg-slate-50 hover:text-black rounded-xl text-sm font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-black hover:bg-slate-900 text-white rounded-xl text-sm font-semibold transition shadow-sm"
            >
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEventModal;
