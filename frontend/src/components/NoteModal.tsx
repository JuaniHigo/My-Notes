// frontend/src/components/NoteModal.tsx
import { useState, useEffect, type FormEvent } from 'react';
import axios from 'axios';
import type { Note, Tag } from '../App';
import './NoteModal.css';

interface NoteModalProps {
  noteToEdit: Note | null;
  allTags: Tag[];
  onClose: () => void;
  onSave: () => void;
}

function NoteModal({ noteToEdit, allTags, onClose, onSave }: NoteModalProps) {
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    if (noteToEdit) {
      setContent(noteToEdit.content);
      setSelectedTags(new Set(noteToEdit.tags.map(t => t.name)));
    } else {
      setContent('');
      setSelectedTags(new Set());
    }
  }, [noteToEdit]);

  const handleTagCheckboxChange = (tagName: string) => {
    const newSelectedTags = new Set(selectedTags);
    if (newSelectedTags.has(tagName)) {
      newSelectedTags.delete(tagName);
    } else {
      newSelectedTags.add(tagName);
    }
    setSelectedTags(newSelectedTags);
  };

  const handleAddNewTag = () => {
    if (newTag && !selectedTags.has(newTag)) {
      setSelectedTags(new Set(selectedTags).add(newTag));
    }
    setNewTag('');
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const payload = {
      content,
      tags: Array.from(selectedTags),
    };

    try {
      if (noteToEdit) {
        await axios.patch(`http://localhost:3000/notes/${noteToEdit.id}`, payload);
      } else {
        await axios.post('http://localhost:3000/notes', payload);
      }
      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving note:', error);
      alert('Could not save the note.');
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <form onSubmit={handleSubmit}>
          <h2>{noteToEdit ? 'Edit Note' : 'Create New Note'}</h2>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note..."
            required
          />

          <div className="tags-section">
            <h4>Existing Tags</h4>
            <div className="checkbox-group">
              {allTags.map(tag => (
                <label key={tag.id}>
                  <input
                    type="checkbox"
                    checked={selectedTags.has(tag.name)}
                    onChange={() => handleTagCheckboxChange(tag.name)}
                  />
                  {tag.name}
                </label>
              ))}
            </div>
            <h4>Add New Tag</h4>
            <div className="new-tag-group">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="New tag..."
              />
              <button type="button" onClick={handleAddNewTag}>Add</button>
            </div>
          </div>

          <div className="modal-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NoteModal;
