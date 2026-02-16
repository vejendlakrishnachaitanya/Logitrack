package com.fareye.Logitrack.controller;

import com.fareye.Logitrack.config.JwtUtil;
import com.fareye.Logitrack.entity.AppUser;
import com.fareye.Logitrack.repository.AppUserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final AppUserRepository repo;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    public AuthController(AppUserRepository repo,
                          JwtUtil jwtUtil,
                          PasswordEncoder passwordEncoder) {
        this.repo = repo;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
    }

    // LOGIN
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody AppUser request) {

        AppUser user = repo.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());

        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        response.put("role", user.getRole());

        return response;
    }

    // SIGNUP
    @PostMapping("/signup")
    public Map<String, String> signup(@RequestBody AppUser request) {

        if (repo.findByUsername(request.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        AppUser user = new AppUser();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        repo.save(user);

        Map<String, String> response = new HashMap<>();
        response.put("message", "User registered successfully");

        return response;
    }

    // UPDATE PASSWORD
    @PutMapping("/update-password")
    public Map<String, String> updatePassword(
            @RequestBody Map<String, String> request,
            @RequestHeader("Authorization") String authHeader) {

        String token = authHeader.substring(7);
        String username = jwtUtil.extractUsername(token);

        AppUser user = repo.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String oldPassword = request.get("oldPassword");
        String newPassword = request.get("newPassword");

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new RuntimeException("Old password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        repo.save(user);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Password updated successfully");

        return response;
    }
}
