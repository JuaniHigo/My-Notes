// frontend/src/App.tsx

import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './App.css'; 
import NoteModal from './components/NoteModal';

// Export interfaces so other components can use them
export interface Tag {
  id: number;
  name: string;
}

export interface Note {
  id: number;
  content: string;
  archived: boolean;
  tags: Tag[];
}

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [showArchived, setShowArchived] = useState(false);
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [filterTag, setFilterTag] = useState<string>('');
  
  // State to manage the modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState<Note | null>(null);

  // Unified function to fetch all data
  const fetchData = useCallback(() => {
    // Build the URL for notes with filters
    let notesUrl = showArchived 
      ? 'http://localhost:3000/notes?archived=true' 
      : 'http://localhost:3000/notes?archived=false';
    
    if (filterTag) {
      notesUrl += `&tag=${filterTag}`;
    }

    // Fetch notes and tags
    axios.get(notesUrl).then(res => setNotes(res.data)).catch(err => console.error("Error fetching notes:", err));
    axios.get('http://localhost:3000/tags').then(res => setAllTags(res.data)).catch(err => console.error("Error fetching tags:", err));
  }, [showArchived, filterTag]);

  // useEffect to load data on initial render and when filters change
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // --- Event Handlers ---
  const openCreateModal = () => {
    setNoteToEdit(null);
    setIsModalOpen(true);
  };

  const openEditModal = (note: Note) => {
    setNoteToEdit(note);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      axios.delete(`http://localhost:3000/notes/${id}`).then(fetchData).catch(err => console.error(err));
    }
  };

  const handleArchiveToggle = (id: number, isArchived: boolean) => {
    axios.patch(`http://localhost:3000/notes/${id}`, { archived: isArchived }).then(fetchData).catch(err => console.error(err));
  };
  
  return (
    <div className="app-container">
      <h1 className="app-title">My Notes</h1>
      
      <div className="top-controls">
        <button className="btn btn-primary" onClick={openCreateModal}>
          Create New Note
        </button>
        <div className="filters">
          <button className="btn" onClick={() => setShowArchived(false)}>View Active</button>
          <button className="btn" onClick={() => setShowArchived(true)}>View Archived</button>
          <select value={filterTag} onChange={e => setFilterTag(e.target.value)} className="tag-filter">
            <option value="">Filter by tag...</option>
            {allTags.map(tag => <option key={tag.id} value={tag.name}>{tag.name}</option>)}
          </select>
        </div>
      </div>
      
      <hr />
      
      <div className="notes-list">
        <h2>{showArchived ? 'Archived Notes' : 'Active Notes'}</h2>
        <ul>
          {notes.map(note => (
            <li key={note.id} className="note-item">
              <div className="note-content">
                <p>{note.content}</p>
                <div className="tags-container">
                  {note.tags.map(tag => <span key={tag.id} className="tag">{tag.name}</span>)}
                </div>
              </div>
              <div className="note-actions">
                <button className="btn btn-secondary" onClick={() => openEditModal(note)}>Edit</button>
                {showArchived ? (
                  <button className="btn btn-success" onClick={() => handleArchiveToggle(note.id, false)}>Unarchive</button>
                ) : (
                  <button className="btn btn-warning" onClick={() => handleArchiveToggle(note.id, true)}>Archive</button>
                )}
                <button className="btn btn-danger" onClick={() => handleDelete(note.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {isModalOpen && (
        <NoteModal 
          noteToEdit={noteToEdit}
          allTags={allTags}
          onClose={() => setIsModalOpen(false)}
          onSave={fetchData}
        />
      )}
    </div>
  );
}

export default App;
