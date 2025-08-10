package com.example.OnlineNotes.Repository;

import com.example.OnlineNotes.Model.Notes;
import com.example.OnlineNotes.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotesRepository extends JpaRepository<Notes, Long> {
    List<Notes> findByUser (User user);
}
