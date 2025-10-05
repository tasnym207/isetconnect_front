package com.example.isetconnect.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.isetconnect.entities.Etudiant;
import com.example.isetconnect.repositories.EtudiantRepository;

@Service
public class EtudiantService {
    @Autowired
    private EtudiantRepository etudiantRepository;

    public List<Etudiant> findAll() {
        return etudiantRepository.findAll();
    }
    public Etudiant findById(Long id) {
        return etudiantRepository.findById(id).orElse(null);
    }
    public Etudiant save(Etudiant etudiant) {
        return etudiantRepository.save(etudiant);
    }
    public boolean delete(Long id) {
        etudiantRepository.deleteById(id);
        return false;
    }
    public Etudiant update(Etudiant etudiant) {
        return etudiantRepository.save(etudiant);
    }
    // Méthode pour compter le nombre d'étudiants
    public long countEtudiants() {
        return etudiantRepository.count();
    }
}
