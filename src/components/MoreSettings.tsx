import { useState } from 'react';
import { Star, Edit2, Mail, FileText, LogOut, X } from 'lucide-react';
import { User } from '../types';

interface MoreSettingsProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  onLogout: () => void;
  onClose: () => void;
}

export default function MoreSettings({ user, onUpdateUser, onLogout, onClose }: MoreSettingsProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    onUpdateUser(editedUser);
    setIsEditing(false);
  };

  const handleWriteToUs = () => {
    window.location.href = 'mailto:support@unmute.com';
  };

  const handlePrivacyPolicy = () => {
    alert('Privacy Policy: Your data is secure and anonymous. We never share your personal information.');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl">
          <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
          >
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-800">User Details</h3>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300"
                >
                  <Edit2 size={18} />
                  Edit
                </button>
              )}
            </div>

            <div className="flex justify-center mb-6">
              <img
                src={editedUser.profilePicture}
                alt={editedUser.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-600 shadow-lg"
              />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedUser.name}
                    onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                ) : (
                  <p className="text-gray-800 font-medium">{editedUser.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <div className="flex items-center gap-2">
                  <Star size={20} className="text-yellow-500 fill-yellow-500" />
                  <p className="text-gray-800 font-medium">{editedUser.rating.toFixed(1)}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Qualification</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedUser.qualification}
                    onChange={(e) => setEditedUser({ ...editedUser, qualification: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                ) : (
                  <p className="text-gray-800 font-medium">{editedUser.qualification}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={editedUser.age}
                      onChange={(e) => setEditedUser({ ...editedUser, age: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  ) : (
                    <p className="text-gray-800 font-medium">{editedUser.age}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedUser.gender}
                      onChange={(e) => setEditedUser({ ...editedUser, gender: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  ) : (
                    <p className="text-gray-800 font-medium">{editedUser.gender}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Affiliation</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedUser.affiliation}
                    onChange={(e) => setEditedUser({ ...editedUser, affiliation: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                ) : (
                  <p className="text-gray-800 font-medium">{editedUser.affiliation}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedUser.phone}
                    onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                ) : (
                  <p className="text-gray-800 font-medium">{editedUser.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedUser.email}
                    onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                ) : (
                  <p className="text-gray-800 font-medium">{editedUser.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                {isEditing ? (
                  <textarea
                    value={editedUser.description}
                    onChange={(e) => setEditedUser({ ...editedUser, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                ) : (
                  <p className="text-gray-800">{editedUser.description}</p>
                )}
              </div>

              {isEditing && (
                <div className="flex gap-3">
                  <button
                    onClick={handleSave}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setEditedUser(user);
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-300 transition-all duration-300"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Actions</h3>

            <button
              onClick={handlePrivacyPolicy}
              className="w-full flex items-center gap-3 px-6 py-4 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <FileText size={24} className="text-blue-600" />
              <span className="text-gray-800 font-medium">Privacy Policy</span>
            </button>

            <button
              onClick={handleWriteToUs}
              className="w-full flex items-center gap-3 px-6 py-4 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Mail size={24} className="text-blue-600" />
              <span className="text-gray-800 font-medium">Write to Us</span>
            </button>

            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-6 py-4 bg-gray-100 rounded-xl hover:bg-red-50 transition-all duration-300 transform hover:-translate-y-0.5 group"
            >
              <LogOut size={24} className="text-blue-600 group-hover:text-red-600 transition-colors" />
              <span className="text-gray-800 font-medium group-hover:text-red-600 transition-colors">Log Out</span>
            </button>

            <button
              onClick={onClose}
              className="w-full flex items-center gap-3 px-6 py-4 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <X size={24} className="text-blue-600" />
              <span className="text-gray-800 font-medium">Exit</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
