import { ReactNode } from 'react';
import { Home, FileText, ScrollText, MessageCircle, User } from 'lucide-react';
import { Screen } from '../types';

interface MainLayoutProps {
  children: ReactNode;
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  onProfileClick: () => void;
}

export default function MainLayout({ children, currentScreen, onNavigate, onProfileClick }: MainLayoutProps) {
  const navItems = [
    { id: 'home' as Screen, icon: Home, label: 'Home' },
    { id: 'notes' as Screen, icon: FileText, label: 'Notes' },
    { id: 'sessions' as Screen, icon: ScrollText, label: 'Sessions' },
    { id: 'chat' as Screen, icon: MessageCircle, label: 'Chat' }
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <main className="flex-1 overflow-auto">
        {children}
      </main>

      <nav className="bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={onProfileClick}
              className="p-2 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-110"
            >
              <User size={24} className="text-blue-600" />
            </button>

            <div className="flex gap-6">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentScreen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    title={item.label}
                  >
                    <Icon size={22} />
                  </button>
                );
              })}
            </div>

            <div className="w-10" />
          </div>
        </div>
      </nav>
    </div>
  );
}
