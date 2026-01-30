import { useState } from 'react';
import Login from './components/Login';
import MainLayout from './components/MainLayout';
import Home from './components/Home';
import Notes from './components/Notes';
import Sessions from './components/Sessions';
import ChatSpace from './components/ChatSpace';
import ProfilePopup from './components/ProfilePopup';
import MoreSettings from './components/MoreSettings';
import { Screen, User } from './types';
import { currentUser as initialUser, clients, initialNotes, sessions, initialChatMessages } from './dummyData';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [showMoreSettings, setShowMoreSettings] = useState(false);
  const [user, setUser] = useState<User>(initialUser);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowMoreSettings(false);
    setShowProfilePopup(false);
    setCurrentScreen('home');
  };

  const handleProfileClick = () => {
    setShowProfilePopup(!showProfilePopup);
  };

  const handleMoreSettings = () => {
    setShowProfilePopup(false);
    setShowMoreSettings(true);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <>
      <MainLayout
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        onProfileClick={handleProfileClick}
      >
        {currentScreen === 'home' && <Home user={user} />}
        {currentScreen === 'notes' && <Notes clients={clients} initialNotes={initialNotes} />}
        {currentScreen === 'sessions' && <Sessions clients={clients} initialSessions={sessions} />}
        {currentScreen === 'chat' && (
          <ChatSpace
            clients={clients}
            sessions={sessions}
            initialMessages={initialChatMessages}
            currentUserId={user.id}
          />
        )}
      </MainLayout>

      {showProfilePopup && (
        <ProfilePopup
          user={user}
          onMoreSettings={handleMoreSettings}
          onClose={() => setShowProfilePopup(false)}
        />
      )}

      {showMoreSettings && (
        <MoreSettings
          user={user}
          onUpdateUser={handleUpdateUser}
          onLogout={handleLogout}
          onClose={() => setShowMoreSettings(false)}
        />
      )}
    </>
  );
}

export default App;
