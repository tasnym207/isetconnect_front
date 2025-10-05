package com.example.isetconnect.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.isetconnect.entities.Demande;
import com.example.isetconnect.repositories.DemandeRepository;

@Service
public class DemandeService {
    @Autowired
    private DemandeRepository demandeRepository;

    public List<Demande> findAll() {
        return demandeRepository.findAll();
    }
    public Demande findById(int id) {
        return demandeRepository.findById(id).orElse(null);
    }
    public Demande save(Demande demande) {
        return demandeRepository.save(demande);
    }
    public boolean delete(int id) {
        demandeRepository.deleteById(id);
        return false;
    }
    public void deleteById(int id) {
        demandeRepository.deleteById(id);
    }
    public Demande update(int id, Demande demande) {
        return demandeRepository.findById(id).orElse(null);
    }
    
    public long countStagesValides() {
        List<Demande> demandes = demandeRepository.findAll();
        return demandes.stream()
                .mapToLong(Demande::getNbreStageValide)  // Utilise NbreStageValide pour additionner les stages validés
                .sum();
    }

    // Calculer le nombre total de stages échoués en utilisant NbreStageEchouee
    public long countStagesEchoues() {
        List<Demande> demandes = demandeRepository.findAll();
        return demandes.stream()
                .mapToLong(Demande::getNbreStageEchouee)  // Utilise NbreStageEchouee pour additionner les stages échoués
                .sum();
    }
    
    public Demande findByIdAndEtudiantId( Long etudiantId) {
        return demandeRepository.findByEtudiantId( etudiantId).orElse(null);
    }
}
