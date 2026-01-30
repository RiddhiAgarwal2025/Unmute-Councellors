import { useEffect, useState } from 'react';
import { Star, Users, Calendar, CheckCircle, DollarSign } from 'lucide-react';
import { User } from '../types';
import { motivationalQuotes } from '../dummyData';

interface HomeProps {
  user: User;
}

export default function Home({ user }: HomeProps) {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className="min-h-full bg-gradient-to-br from-blue-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
          <p className="text-xl text-gray-700 italic leading-relaxed">"{quote}"</p>
        </div>

        <div className="border-t-2 border-gray-200 my-6"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Your Rating</h3>
              <Star className="text-yellow-500 fill-yellow-500" size={28} />
            </div>
            <p className="text-4xl font-bold text-blue-600">{user.rating.toFixed(1)}</p>
            <p className="text-sm text-gray-500 mt-2">Based on client feedback</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Subscribers</h3>
              <Users className="text-blue-600" size={28} />
            </div>
            <p className="text-4xl font-bold text-blue-600">{user.subscribers}</p>
            <p className="text-sm text-gray-500 mt-2">Active subscribers</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Money Earned</h3>
              <DollarSign className="text-green-600" size={28} />
            </div>
            <p className="text-4xl font-bold text-blue-600">${user.moneyEarned.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-2">Total earnings</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Scheduled</h3>
              <Calendar className="text-purple-600" size={28} />
            </div>
            <p className="text-4xl font-bold text-blue-600">{user.sessionsScheduled}</p>
            <p className="text-sm text-gray-500 mt-2">Upcoming sessions</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Attended</h3>
              <CheckCircle className="text-green-600" size={28} />
            </div>
            <p className="text-4xl font-bold text-blue-600">{user.sessionsAttended}</p>
            <p className="text-sm text-gray-500 mt-2">Completed sessions</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Welcome back, {user.name.split(' ')[0]}!</h2>
          <p className="text-blue-100 text-lg">
            You're making a difference in students' lives. Keep up the great work!
          </p>
        </div>
      </div>
    </div>
  );
}
