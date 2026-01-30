import { useState, useEffect, useRef } from 'react';
import { Send, Clock, Calendar } from 'lucide-react';
import { Client, Session, ChatMessage } from '../types';

interface ChatSpaceProps {
  clients: Client[];
  sessions: Session[];
  initialMessages: ChatMessage[];
  currentUserId: string;
}

export default function ChatSpace({ clients, sessions, initialMessages, currentUserId }: ChatSpaceProps) {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedClient]);

  const subscribedClients = clients.filter(c => c.isSubscribed);

  const getActiveSession = (clientId: string): Session | null => {
    const now = currentTime;
    return sessions.find(
      s =>
        s.clientId === clientId &&
        s.mode === 'Text' &&
        s.scheduledTime <= now &&
        s.endTime >= now
    ) || null;
  };

  const getUpcomingSession = (clientId: string): Session | null => {
    const now = currentTime;
    return sessions.find(
      s =>
        s.clientId === clientId &&
        s.mode === 'Text' &&
        s.scheduledTime > now
    ) || null;
  };

  const getCountdown = (scheduledTime: Date): string => {
    const diff = scheduledTime.getTime() - currentTime.getTime();
    if (diff <= 0) return 'Now';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const canChat = selectedClient ? getActiveSession(selectedClient.id) !== null : false;
  const upcomingSession = selectedClient ? getUpcomingSession(selectedClient.id) : null;

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedClient || !canChat) return;

    const message: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUserId,
      recipientId: selectedClient.id,
      message: newMessage,
      timestamp: new Date()
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const clientMessages = selectedClient
    ? messages.filter(
        m =>
          (m.senderId === selectedClient.id && m.recipientId === currentUserId) ||
          (m.senderId === currentUserId && m.recipientId === selectedClient.id)
      )
    : [];

  return (
    <div className="h-full flex bg-gray-50">
      <div className="w-1/5 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-4 border-b border-gray-200 bg-blue-600">
          <h2 className="text-lg font-semibold text-white">Subscribed Clients</h2>
        </div>
        <div className="p-2">
          {subscribedClients.map(client => (
            <button
              key={client.id}
              onClick={() => setSelectedClient(client)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 mb-2 ${
                selectedClient?.id === client.id
                  ? 'bg-blue-100 border-2 border-blue-600'
                  : 'hover:bg-gray-100'
              }`}
            >
              <img
                src={client.profilePicture}
                alt={client.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-gray-800 truncate">{client.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {selectedClient ? (
          <>
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center gap-4">
                <img
                  src={selectedClient.profilePicture}
                  alt={selectedClient.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-blue-600"
                />
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800">{selectedClient.name}</h2>
                  {canChat ? (
                    <span className="text-sm text-green-600 font-medium">Session Active</span>
                  ) : upcomingSession ? (
                    <span className="text-sm text-blue-600 font-medium">
                      Next session in {getCountdown(upcomingSession.scheduledTime)}
                    </span>
                  ) : (
                    <span className="text-sm text-gray-500">No active session</span>
                  )}
                </div>
              </div>
            </div>

            {canChat ? (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {clientMessages.map(msg => {
                    const isOwn = msg.senderId === currentUserId;
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                            isOwn
                              ? 'bg-blue-600 text-white rounded-br-none'
                              : 'bg-white text-gray-800 rounded-bl-none shadow-md'
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{msg.message}</p>
                          <p
                            className={`text-xs mt-1 ${
                              isOwn ? 'text-blue-200' : 'text-gray-500'
                            }`}
                          >
                            {msg.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                <div className="bg-white border-t border-gray-200 p-4">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2"
                    >
                      <Send size={20} />
                      Send
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  {upcomingSession ? (
                    <>
                      <Clock size={64} className="text-blue-600 mx-auto mb-4" />
                      <p className="text-2xl font-semibold text-gray-800 mb-2">Session Starts Soon</p>
                      <p className="text-lg text-gray-600 mb-4">
                        Your chat session will begin in
                      </p>
                      <div className="bg-blue-100 rounded-2xl px-8 py-4 inline-block">
                        <p className="text-3xl font-bold text-blue-600">
                          {getCountdown(upcomingSession.scheduledTime)}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <Calendar size={64} className="text-gray-300 mx-auto mb-4" />
                      <p className="text-2xl font-semibold text-gray-800 mb-2">No Active Session</p>
                      <p className="text-lg text-gray-600">
                        Book a text session to start chatting
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Send size={64} className="text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500">Select a client to view chat</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
