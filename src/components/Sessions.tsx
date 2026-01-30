import { useState, useEffect } from 'react';
import FeedbackForm from './FeedbackForm';
import { Video, Phone, MessageSquare, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Client, Session } from '../types';

export default function Sessions({ clients, initialSessions }: SessionsProps) {
  const [sessions, setSessions] = useState<Session[]>(initialSessions);
  const [, setCurrentTime] = useState(new Date());
  const [showFeedback, setShowFeedback] = useState(false);
  const [pendingFeedbackSession, setPendingFeedbackSession] = useState<Session | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());

      setSessions(prevSessions => {
        const now = new Date();
        let feedbackTriggered = false;
        let feedbackSession: Session | null = null;
        const updated = prevSessions.map(session => {
          if (session.status === 'Upcoming' && session.endTime < now) {
            feedbackTriggered = true;
            feedbackSession = { ...session, status: 'Unattended' as const };
            return feedbackSession;
          }
          return session;
        });
        if (feedbackTriggered && feedbackSession) {
          setPendingFeedbackSession(feedbackSession);
          setShowFeedback(true);
        }
        return updated;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getClientName = (clientId: string) => {
    return clients.find(c => c.id === clientId)?.name || 'Unknown Client';
  };

  const getCountdown = (scheduledTime: Date): string => {
    const now = new Date();
    const diff = scheduledTime.getTime() - now.getTime();

    if (diff <= 0) return 'Now';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${seconds}s`;
    return `${seconds}s`;
  };

  const canStartChat = (session: Session): boolean => {
    if (session.mode !== 'Text') return false;
    const now = new Date();
    const fiveMinsBefore = new Date(session.scheduledTime.getTime() - 5 * 60 * 1000);
    return now >= fiveMinsBefore && now <= session.endTime;
  };

  const handleStartChat = (sessionId: string) => {
    // Simulate session end after chat for demo
    setTimeout(() => {
      const endedSession = sessions.find(s => s.id === sessionId);
      if (endedSession) {
        setPendingFeedbackSession({ ...endedSession, status: 'Attended' });
        setShowFeedback(true);
      }
    }, 2000);
  };

  const handleFeedbackSubmit = (rating: number, description: string) => {
    if (pendingFeedbackSession) {
      setSessions(prev => prev.map(s =>
        s.id === pendingFeedbackSession.id ? { ...s, feedback: { rating, description } } : s
      ));
    }
    setShowFeedback(false);
    setPendingFeedbackSession(null);
    // Optionally show a thank you message
    alert('Thank you for your feedback!');
  };

  const sortedSessions = [...sessions].sort((a, b) => {
    if (a.status === 'Upcoming' && b.status !== 'Upcoming') return -1;
    if (a.status !== 'Upcoming' && b.status === 'Upcoming') return 1;
    return a.scheduledTime.getTime() - b.scheduledTime.getTime();
  });

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'Video':
        return <Video size={24} className="text-blue-600" />;
      case 'Audio':
        return <Phone size={24} className="text-green-600" />;
      case 'Text':
        return <MessageSquare size={24} className="text-purple-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Attended':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            <CheckCircle size={16} />
            Attended
          </span>
        );
      case 'Unattended':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
            <XCircle size={16} />
            Unattended
          </span>
        );
      case 'Upcoming':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            <Clock size={16} />
            Upcoming
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {showFeedback && (
        <FeedbackForm onSubmit={handleFeedbackSubmit} />
      )}
      <div className="h-full flex bg-gray-50">
      <div className="w-1/5 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-4 border-b border-gray-200 bg-blue-600">
          <h2 className="text-lg font-semibold text-white">Clients</h2>
        </div>
        <div className="p-2">
          {clients.map(client => (
            <div
              key={client.id}
              className="flex items-center gap-3 p-3 rounded-xl mb-2 hover:bg-gray-100 transition-all duration-300"
            >
              <img
                src={client.profilePicture}
                alt={client.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-gray-800 truncate">{client.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Scheduled Sessions</h2>

        <div className="space-y-4">
          {sortedSessions.map(session => {
            const client = clients.find(c => c.id === session.clientId);
            return (
              <div
                key={session.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-blue-600"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    {client && (
                      <img
                        src={client.profilePicture}
                        alt={client.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-800">
                          {getClientName(session.clientId)}
                        </h3>
                        {getStatusBadge(session.status)}
                      </div>
                      <div className="flex items-center gap-6 text-gray-600 mb-3">
                        <div className="flex items-center gap-2">
                          {getModeIcon(session.mode)}
                          <span className="font-medium">{session.mode}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={20} className="text-gray-400" />
                          <span>{session.scheduledTime.toLocaleString()}</span>
                        </div>
                      </div>
                      {session.status === 'Upcoming' && (
                        <div className="flex items-center gap-2 text-blue-600 font-semibold">
                          <Clock size={20} />
                          <span>Starts in: {getCountdown(session.scheduledTime)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {canStartChat(session) && (
                    <button
                      onClick={() => handleStartChat(session.id)}
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      Start Chat
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {sortedSessions.length === 0 && (
          <div className="text-center py-12">
            <Clock size={64} className="text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No sessions scheduled</p>
          </div>
        )}

      </div>
    </div>
    </>
  );
}
