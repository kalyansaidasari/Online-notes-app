package com.example.OnlineNotes.Service;

import com.example.OnlineNotes.Model.User;
import com.example.OnlineNotes.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    // Register user
    public String register(User user) {
        if (userRepo.findByEmail(user.getEmail()) != null) {
            return "Email already exists";
        }
        userRepo.save(user);
        return "User registered successfully";
    }

    // Login user
    public User login(String email, String password) {
        User user = userRepo.findByEmail(email);
        if (user != null && user.getPassword().equals(password)) {
            return user;
        }
        return null;
    }

    // Get user by email
    public User getUserByEmail(String email) {
        return userRepo.findByEmail(email);
    }
}
