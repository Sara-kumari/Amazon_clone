
import React, { useEffect } from 'react';
import { useGlobalState } from '../context/StateContext';
import { CheckCircle2, X } from 'lucide-react';

export const Notifications: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  if (state.notifications.length === 0) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[200] space-y-3 pointer-events-none">
      {state.notifications.map((n) => (
        <NotificationItem key={n.id} id={n.id} message={n.message} onClose={(id) => dispatch({ type: 'REMOVE_NOTIFICATION', payload: id })} />
      ))}
    </div>
  );
};

const NotificationItem: React.FC<{ id: string, message: string, onClose: (id: string) => void }> = ({ id, message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 4000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  return (
    <div className="bg-white border-l-4 border-green-500 shadow-2xl rounded-md p-4 flex items-center gap-3 w-80 pointer-events-auto animate-[slideIn_0.3s_ease-out]">
      <CheckCircle2 className="text-green-500 shrink-0" size={20} />
      <p className="text-xs font-bold text-gray-800 flex-grow">{message}</p>
      <button onClick={() => onClose(id)} className="text-gray-400 hover:text-black"><X size={14} /></button>
      <style>{`@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
    </div>
  );
};
