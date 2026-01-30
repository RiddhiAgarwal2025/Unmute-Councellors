import { useState } from 'react';

interface FeedbackFormProps {
  onSubmit: (rating: number, description: string) => void;
}

export default function FeedbackForm({ onSubmit }: FeedbackFormProps) {
  const [rating, setRating] = useState(0);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || description.trim() === '') {
      setError('Please provide a rating and description.');
      return;
    }
    setError('');
    onSubmit(rating, description);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center text-[#0a1a66]">Session Feedback</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2 text-[#0a1a66]">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                className={`text-2xl ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                onClick={() => setRating(star)}
                aria-label={`Rate ${star}`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2 text-[#0a1a66]">Description</label>
          <textarea
            className="w-full p-3 rounded-lg border border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your experience..."
          />
        </div>
        {error && <div className="text-red-500 mb-2 text-center">{error}</div>}
        <button
          type="submit"
          className="w-full bg-[#3b82f6] text-white py-2 rounded-xl font-semibold hover:bg-[#0a1a66] transition-all duration-300"
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
}
