package com.fareye.Logitrack.service;

import com.fareye.Logitrack.entity.AppUser;

public interface AuthService {
    AppUser login(String username, String password);
}
