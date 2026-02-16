package com.fareye.Logitrack.service.impl;

import com.fareye.Logitrack.entity.AppUser;
import com.fareye.Logitrack.repository.AppUserRepository;
import com.fareye.Logitrack.service.AuthService;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final AppUserRepository appUserRepository;

    public AuthServiceImpl(AppUserRepository appUserRepository) {
        this.appUserRepository = appUserRepository;
    }

    @Override
    public AppUser login(String username, String password) {
        return appUserRepository.findByUsername(username)
                .filter(user -> user.getPassword().equals(password))
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));
    }
}
