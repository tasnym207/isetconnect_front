package com.example.isetconnect.services;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.isetconnect.entities.Offre;
import com.example.isetconnect.repositories.OffreRepository;

@Service
@Transactional
public class OffreService {

    private final OffreRepository offreRepository;

    public OffreService(OffreRepository offreRepository) {
        this.offreRepository = offreRepository;
    }

    // 1. CRUD Basics
    public Offre creerOffre(Offre offre) {
        return offreRepository.save(offre);
    }

    public Offre modifierOffre(Long id, Offre offre) {
        offre.setId(id); // S'assurer que l'ID est correct
        return offreRepository.save(offre);
    }

    public void supprimerOffre(Long id) {
        offreRepository.deleteById(id);
    }

    public Offre getOffreById(Long id) {
        return offreRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Offre non trouvée"));
    }

    public List<Offre> getAllOffres() {
        return offreRepository.findAll();
    }

    // 2. Recherche/Filtrage
    public List<Offre> rechercherParTitre(String titre) {
        return offreRepository.findByTitreContainingIgnoreCase(titre);
    }

    public List<Offre> rechercherParType(String type) {
        return offreRepository.findByType(type);
    }

    public List<Offre> getOffresActives() {
        return offreRepository.findByActiveTrue();
    }

    // 3. Gestion de visibilité
    /*public void publierOffre(Long id) {
        Offre offre = getOffreById(id);
        offre.setActive(true);
        offreRepository.save(offre);
    }*/

    /*public void masquerOffre(Long id) {
        Offre offre = getOffreById(id);
        offre.setActive(false);
        offreRepository.save(offre);
    }*/

    // 4. Statistiques
    public long compterOffresActives() {
        return offreRepository.countByActiveTrue();
    }

    // 5. Méthodes métiers spécifiques
   /* public List<Offre> getOffresExpirantSoon() {
        // Implémentation custom (ex: offres expirant dans 7 jours)
        //return offreRepository.findOffresExpirantSoon();
    }*/
    public Offre marquerActive(Long id) {
        // Récupérer l'offre par son ID
        Offre offre = getOffreById(id);
        
        // Vérifier si l'offre est déjà active
        if (offre.isActive()) {
            throw new RuntimeException("L'offre est déjà active");
        }
        
        // Mettre à jour la propriété active
        offre.setActive(true);
        
        // Sauvegarder les changements
        return offreRepository.save(offre);
    }

}