package com.example.isetconnect.controllers;

import com.example.isetconnect.entities.LoginRequest;
import com.example.isetconnect.entities.LoginResponse;
import com.example.isetconnect.services.AuthService;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest) {
        String login = loginRequest.getLogin();
        String password = loginRequest.getMotdepasse();
        
        // Authentification de l'utilisateur
        Map<String, Object> authResponse = authService.authenticate(login, password);

        // Si l'utilisateur est trouvé et authentifié
        if (authResponse != null) {
            LoginResponse response = new LoginResponse();
            response.setEmail(login);
            response.setId((Long) authResponse.get("id"));
            response.setRole((String) authResponse.get("role"));

            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(401).body(null); // Unauthorized
        }
    }
}