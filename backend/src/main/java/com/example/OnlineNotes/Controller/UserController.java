package com.example.OnlineNotes.Controller;

import com.example.OnlineNotes.Model.User;
import com.example.OnlineNotes.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserRepository ur;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody User user) {
        if (ur.findByEmail(user.getEmail()) != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("Email already exists");
        }

        ur.save(user);
        return ResponseEntity.status(HttpStatus.CREATED).body("User  registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User request) {
        User existingUser  = ur.findByEmail(request.getEmail());
        if (existingUser  == null || !existingUser .getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }

        Map<String, String> response = new HashMap<>();
        response.put("email", existingUser .getEmail());
        response.put("username", existingUser .getUsername());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/changepassword")
    public ResponseEntity<?> changePassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String newPassword = request.get("newPassword");

        if (email == null || newPassword == null) {
            return ResponseEntity.badRequest().body("Email and new password required");
        }

        User user = ur.findByEmail(email);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User  not found");
        }

        user.setPassword(newPassword);
        ur.save(user);

        return ResponseEntity.ok("Password updated successfully");
    }
}
