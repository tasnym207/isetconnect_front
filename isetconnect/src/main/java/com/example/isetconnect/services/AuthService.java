package com.example.isetconnect.services;

import com.example.isetconnect.entities.Administrateur;
import com.example.isetconnect.entities.Entreprise;
import com.example.isetconnect.entities.Etudiant;
import com.example.isetconnect.entities.LoginRequest;
import com.example.isetconnect.entities.LoginResponse;
import com.example.isetconnect.repositories.AdministrateurRepository;
import com.example.isetconnect.repositories.EntrepriseRepository;
import com.example.isetconnect.repositories.EtudiantRepository;

import java.util.Map;

import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final EtudiantRepository etudiantRepository;
    private final AdministrateurRepository adminRepository;
    private final EntrepriseRepository entrepriseRepository;

    public AuthService(EtudiantRepository etudiantRepository,
                      AdministrateurRepository adminRepository,
                      EntrepriseRepository entrepriseRepository) {
        this.etudiantRepository = etudiantRepository;
        this.adminRepository = adminRepository;
        this.entrepriseRepository = entrepriseRepository;
    }

   /* public Map<String, Object> authenticate(String login, String password) {
        // Check student
        Etudiant etudiant = etudiantRepository.findByEmail(login);
        if (etudiant != null && etudiant.getMotdepasse().equals(password)) {
            return Map.of(
                "role", "ETUDIANT",
                "email", etudiant.getEmail(),
                "id", etudiant.getId()
            );
        }

        // Check admin
        Administrateur admin = adminRepository.findByEmail(login);
        if (admin != null && admin.getMotdepasse().equals(password)) {
            return Map.of(
                "role", "ADMIN",
                "email", admin.getEmail(),
                "id", admin.getId()
            );
        }

        // Check company
        Entreprise entreprise = entrepriseRepository.findByEmailRH(login);
        if (entreprise != null && entreprise.getMotdepasse().equals(password)) {
            return Map.of(
                "role", "ENTREPRISE",
                "email", entreprise.getEmailRH(),
                "id", entreprise.getId()
            );
        }

        // Return null if no match
        return null;
    }*/
    public Map<String, Object> authenticate(String login, String password) {
        // Vérifier l'étudiant
        Etudiant etudiant = etudiantRepository.findByEmail(login);
        if (etudiant != null && etudiant.getMotdepasse().equals(password)) {
            return Map.of("role", "ETUDIANT", "id", etudiant.getId());
        }

        // Vérifier l'administrateur
        Administrateur admin = adminRepository.findByEmail(login);
        if (admin != null && admin.getMotdepasse().equals(password)) {
            return Map.of("role", "ADMIN", "id", admin.getId());
        }

        // Vérifier l'entreprise
        Entreprise entreprise = entrepriseRepository.findByEmailRH(login);
        if (entreprise != null && entreprise.getMotdepasse().equals(password)) {
            return Map.of("role", "ENTREPRISE", "id", entreprise.getId());
        }

        // Si aucune correspondance n'a été trouvée
        return null;
    }
    private LoginResponse createLoginResponse(String email, Long id, String role) {
        LoginResponse response = new LoginResponse();
        response.setEmail(email);
        response.setId(id);
        response.setRole(role);
        return response;
    }
}