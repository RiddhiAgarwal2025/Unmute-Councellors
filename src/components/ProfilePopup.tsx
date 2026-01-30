import { Star } from 'lucide-react';
import { User } from '../types';

interface ProfilePopupProps {
  user: User;
  onMoreSettings: () => void;
  onClose: () => void;
}

export default function ProfilePopup({ user, onMoreSettings, onClose }: ProfilePopupProps) {
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="fixed bottom-20 left-4 z-50 bg-white rounded-2xl shadow-2xl p-6 w-80 transform transition-all duration-300 animate-slideUp">
        <div className="flex flex-col items-center">
          <img
            src={user.profilePicture}
            alt={user.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-blue-600 shadow-lg mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-800 mb-1">{user.name}</h3>
          <div className="flex items-center gap-1 mb-4">
            <Star size={18} className="text-yellow-500 fill-yellow-500" />
            <span className="text-lg font-medium text-gray-700">{user.rating.toFixed(1)}</span>
          </div>
          <button
            onClick={onMoreSettings}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            More Settings
          </button>
        </div>
      </div>
    </>
  );
}
