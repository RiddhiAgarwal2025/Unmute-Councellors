import { useState, useEffect } from 'react';
import { FileText, Save } from 'lucide-react';
import { Client, Note } from '../types';

interface NotesProps {
  clients: Client[];
  initialNotes: Note[];
}

export default function Notes({ clients, initialNotes }: NotesProps) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [currentNote, setCurrentNote] = useState('');

  useEffect(() => {
    if (selectedClient) {
      const existingNote = notes.find(n => n.clientId === selectedClient.id);
      setCurrentNote(existingNote?.content || '');
    }
  }, [selectedClient, notes]);

  const handleSaveNote = () => {
    if (!selectedClient) return;

    const existingNoteIndex = notes.findIndex(n => n.clientId === selectedClient.id);
    const updatedNotes = [...notes];

    if (existingNoteIndex >= 0) {
      updatedNotes[existingNoteIndex] = {
        ...updatedNotes[existingNoteIndex],
        content: currentNote,
        lastUpdated: new Date()
      };
    } else {
      updatedNotes.push({
        id: `note-${Date.now()}`,
        clientId: selectedClient.id,
        content: currentNote,
        lastUpdated: new Date()
      });
    }

    setNotes(updatedNotes);
    alert('Note saved successfully!');
  };

  return (
    <div className="h-full flex bg-gray-50">
      <div className="w-1/5 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-4 border-b border-gray-200 bg-blue-600">
          <h2 className="text-lg font-semibold text-white">Clients</h2>
        </div>
        <div className="p-2">
          {clients.map(client => (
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
            <div className="bg-white border-b border-gray-200 p-6">
              <div className="flex items-center gap-4">
                <img
                  src={selectedClient.profilePicture}
                  alt={selectedClient.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-blue-600"
                />
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{selectedClient.name}</h2>
                  <p className="text-gray-600">Client Notes</p>
                </div>
              </div>
            </div>

            <div className="flex-1 p-6">
              <textarea
                value={currentNote}
                onChange={(e) => setCurrentNote(e.target.value)}
                placeholder="Start taking notes about this client's sessions, progress, and important points to remember..."
                className="w-full h-full p-6 rounded-2xl border-2 border-gray-200 focus:border-blue-600 focus:outline-none resize-none text-gray-800 text-lg leading-relaxed shadow-inner"
              />
            </div>

            <div className="bg-white border-t border-gray-200 p-4">
              <button
                onClick={handleSaveNote}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <Save size={20} />
                Save Note
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <FileText size={64} className="text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500">Click on a client profile to view or start taking notes</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
