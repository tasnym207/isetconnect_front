package com.example.isetconnect.controllers;

import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.isetconnect.entities.Demande;
import com.example.isetconnect.entities.DemandeStatus;
import com.example.isetconnect.entities.Entreprise;
import com.example.isetconnect.entities.Etudiant;
import com.example.isetconnect.entities.Offre;
import com.example.isetconnect.repositories.EntrepriseRepository;
import com.example.isetconnect.services.OffreService;

@RestController
@RequestMapping("/api/offres")
public class OffreController {

    private final OffreService offreService;
    private final EntrepriseRepository entrepriseRepository;

    @Autowired
    public OffreController(OffreService offreService,EntrepriseRepository entrepriseRepository) {
        this.offreService = offreService;
        this.entrepriseRepository=entrepriseRepository;
    }

    // 1. CRUD Basics
    /*@PostMapping
    public ResponseEntity<Offre> creerOffre(@RequestBody Offre offre) {
        Offre nouvelleOffre = offreService.creerOffre(offre);
        return ResponseEntity.status(HttpStatus.CREATED).body(nouvelleOffre);
    }*/
    @PostMapping
    public ResponseEntity<?> createOffre(@RequestBody Offre offreRequest) {
        try {
            // Vérifiez que l'entreprise existe
            Optional<Entreprise> entreprise = entrepriseRepository.findById(offreRequest.getEntreprise().getId());
            if (entreprise.isEmpty()) {
                return ResponseEntity.badRequest().body("L'entreprise spécifiée n'existe pas");
            }

            // Créez une nouvelle offre
            Offre nouvelleOffre = new Offre();
            nouvelleOffre.setTitre(offreRequest.getTitre());
            nouvelleOffre.setDescription(offreRequest.getDescription());
            nouvelleOffre.setDuree(offreRequest.getDuree());
            nouvelleOffre.setZone(offreRequest.getZone());
            nouvelleOffre.setType(offreRequest.getType());

            // Champs automatiques
            nouvelleOffre.setDatePublication(new Date());
            nouvelleOffre.setActive(false);

            // Associez l'entreprise existante
            nouvelleOffre.setEntreprise(entreprise.get());

            // Sauvegarder l'offre
            Offre savedOffre = offreService.creerOffre(nouvelleOffre);
            return ResponseEntity.ok(savedOffre);
            
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                   .body("Erreur lors de la création: " + e.getMessage());
        }
    }



    @PutMapping("/{id}")
    public ResponseEntity<Offre> modifierOffre(@PathVariable Long id, @RequestBody Offre offre) {
        Offre offreModifiee = offreService.modifierOffre(id, offre);
        return ResponseEntity.ok(offreModifiee);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimerOffre(@PathVariable Long id) {
        offreService.supprimerOffre(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Offre> getOffreById(@PathVariable Long id) {
        Offre offre = offreService.getOffreById(id);
        return ResponseEntity.ok(offre);
    }

    @GetMapping
    public ResponseEntity<List<Offre>> getAllOffres() {
        List<Offre> offres = offreService.getAllOffres();
        return ResponseEntity.ok(offres);
    }

    // 2. Recherche/Filtrage
    @GetMapping("/recherche")
    public ResponseEntity<List<Offre>> rechercherParTitre(@RequestParam String titre) {
        List<Offre> offres = offreService.rechercherParTitre(titre);
        return ResponseEntity.ok(offres);
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<Offre>> rechercherParType(@PathVariable String type) {
        List<Offre> offres = offreService.rechercherParType(type);
        return ResponseEntity.ok(offres);
    }

    @GetMapping("/actives")
    public ResponseEntity<List<Offre>> getOffresActives() {
        List<Offre> offres = offreService.getOffresActives();
        return ResponseEntity.ok(offres);
    }

    // 3. Statistiques
    @GetMapping("/stats/actives")
    public ResponseEntity<Long> compterOffresActives() {
        long count = offreService.compterOffresActives();
        return ResponseEntity.ok(count);
    }

    // Vous pouvez décommenter et implémenter ces méthodes si nécessaire
    /*
    @PatchMapping("/{id}/publier")
    public ResponseEntity<Void> publierOffre(@PathVariable Long id) {
        offreService.publierOffre(id);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/{id}/masquer")
    public ResponseEntity<Void> masquerOffre(@PathVariable Long id) {
        offreService.masquerOffre(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/expirant-bientot")
    public ResponseEntity<List<Offre>> getOffresExpirantSoon() {
        List<Offre> offres = offreService.getOffresExpirantSoon();
        return ResponseEntity.ok(offres);
    }
    */
    @PostMapping("/activer/{id}")
    public ResponseEntity<Offre> activerOffre(@PathVariable Long id) {
        try {
            Offre offreActive = offreService.marquerActive(id);
            return ResponseEntity.ok(offreActive);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(null);
        }
    }
}