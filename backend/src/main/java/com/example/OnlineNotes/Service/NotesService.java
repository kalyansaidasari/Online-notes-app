package com.example.OnlineNotes.Service;

import com.example.OnlineNotes.Model.Notes;
import com.example.OnlineNotes.Model.User;
import com.example.OnlineNotes.Repository.NotesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotesService {

    @Autowired
    private NotesRepository noteRepo;

    public Notes saveNote(Notes notes) {
        return noteRepo.save(notes);
    }

    public List<Notes> getNotesByUser (User user) {
        return noteRepo.findByUser (user); 
    }

    public ResponseEntity<?> updateNote(Long id, Notes updatedNote) {
        return noteRepo.findById(id).map(note -> {
            note.setName(updatedNote.getName());
            note.setContent(updatedNote.getContent());
            noteRepo.save(note);
            return ResponseEntity.ok().body("Note updated");
        }).orElse(ResponseEntity.notFound().build());
    }

    public ResponseEntity<?> deleteNote(Long id) {
        if (noteRepo.existsById(id)) {
            noteRepo.deleteById(id);
            return ResponseEntity.ok().body("Note deleted");
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    public Notes getNoteById(Long id) {
        return noteRepo.findById(id).orElse(null);
    }
}

