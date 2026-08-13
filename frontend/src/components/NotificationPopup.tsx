import React from 'react';

interface NotificationPopupProps {
  type: 'success' | 'error';
  message: string;
  onClose: () => void;
}

export const NotificationPopup: React.FC<NotificationPopupProps> = ({ type, message, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-sm p-6 shadow-2xl animate-in zoom-in-95 duration-200 text-center">
        <div className="flex justify-center mb-4">
          {type === 'success' ? (
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          ) : (
            <div className="w-12 h-12 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          )}
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">
          {type === 'success' ? 'Success' : 'Error'}
        </h3>
        <p className="text-sm text-slate-650 mb-6">{message}</p>
        <button
          onClick={onClose}
          className="w-full bg-black hover:bg-slate-900 text-white font-semibold py-2.5 rounded-xl text-sm transition shadow-sm"
        >
          OK
        </button>
      </div>
    </div>
  );
};

export default NotificationPopup;
