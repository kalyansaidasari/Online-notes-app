package com.example.OnlineNotes.Controller;

import com.example.OnlineNotes.Model.Notes;
import com.example.OnlineNotes.Model.User;
import com.example.OnlineNotes.Repository.UserRepository;
import com.example.OnlineNotes.Service.NotesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/notes")
public class NotesController {

    @Autowired
    private NotesService noteService;

    @Autowired
    private UserRepository userRepo;

    @PostMapping("/save")
    public ResponseEntity<?> saveNote(@RequestBody Notes note) {
        if (note.getUser () == null || note.getUser ().getEmail() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email is required");
        }

        User user = userRepo.findByEmail(note.getUser ().getEmail());
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User  not found");
        }

        note.setUser (user);
        return ResponseEntity.ok(noteService.saveNote(note));
    }

    @GetMapping("/user")
    public ResponseEntity<List<Notes>> getUserNotes(@RequestParam String email) { 
        User user = userRepo.findByEmail(email);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        List<Notes> notes = noteService.getNotesByUser (user);
        return ResponseEntity.ok(notes);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateNote(@PathVariable Long id, @RequestBody Notes updatedNote) {
    Notes existingNote = noteService.getNoteById(id);
    if (existingNote == null) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Note not found");
    }

    // Only allow updating if the note belongs to the logged-in user
    if (!existingNote.getUser().getEmail().equals(updatedNote.getUser().getEmail())) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("You are not authorized to update this note");
    }

    existingNote.setName(updatedNote.getName());
    existingNote.setContent(updatedNote.getContent());

    return ResponseEntity.ok(noteService.saveNote(existingNote));
}

}
