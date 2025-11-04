package com.smartlibrary.backend.controller;

import com.smartlibrary.backend.model.User;
import com.smartlibrary.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    // 🔹 Тіркелу (Register)
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        Optional<User> existing = userService.findByEmail(user.getEmail());
        if (existing.isPresent()) {
            return ResponseEntity.badRequest().body("User already exists");
        }

        // Әдепкі мәндер
        if (user.getName() == null || user.getName().isBlank()) {
            user.setName("User");
        }
        user.setAdmin(false); // Барлық жаңа қолданушылар admin емес

        User created = userService.register(user);
        return ResponseEntity.ok(created);
    }

    // 🔹 Кіру (Login)
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {
        Optional<User> found = userService.findByEmail(loginRequest.getEmail());

        if (found.isPresent()) {
            User user = found.get();

            // ⚠️ Демо: таза пароль тек тестке арналған. Production үшін BCrypt пайдалану керек
            if (user.getPassword().equals(loginRequest.getPassword())) {
                Map<String, Object> response = new HashMap<>();
                response.put("id", user.getId());
                response.put("name", user.getName());
                response.put("email", user.getEmail());
                response.put("isAdmin", user.isAdmin()); // admin/пайдаланушы айырмашылығы
                return ResponseEntity.ok(response);
            }
        }
        return ResponseEntity.status(401).body("Invalid credentials");
    }
}
