package com.smartlibrary.backend.service;

import com.smartlibrary.backend.model.User;
import com.smartlibrary.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    // Тіркеу (register)
    public User register(User user) {
        return repo.save(user);
    }

    // Email арқылы іздеу
    public Optional<User> findByEmail(String email) {
        return repo.findByEmail(email);
    }

    // ID арқылы табу
    public Optional<User> findById(String id) {
        return repo.findById(id);
    }
}
