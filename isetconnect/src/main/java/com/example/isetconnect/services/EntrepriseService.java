package com.example.isetconnect.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.isetconnect.entities.Entreprise;
import com.example.isetconnect.repositories.EntrepriseRepository;

@Service
public class EntrepriseService {
    @Autowired
    private EntrepriseRepository entrepriseRepository;

    public List<Entreprise> getAllEntreprises() {
        return entrepriseRepository.findAll();
    }
    public Entreprise getEntrepriseById(long id) {
        return entrepriseRepository.findById(id).orElse(null);
    }
    public Entreprise addEntreprise(Entreprise entreprise) {
        return entrepriseRepository.save(entreprise);
    }
    public Entreprise updateEntreprise(long id, Entreprise entreprise) {
        return entrepriseRepository.findById(id).orElse(null);
    }
    public boolean deleteEntreprise(long id) {
        entrepriseRepository.deleteById(id);
        return false;
    }

}
