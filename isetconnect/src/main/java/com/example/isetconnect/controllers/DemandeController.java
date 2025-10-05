package com.example.isetconnect.controllers;

import java.time.LocalDate;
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
import org.springframework.web.bind.annotation.RestController;

import com.example.isetconnect.entities.Demande;
import com.example.isetconnect.entities.DemandeStatus;
import com.example.isetconnect.entities.Entreprise;
import com.example.isetconnect.entities.Etudiant;
import com.example.isetconnect.repositories.EtudiantRepository;
import com.example.isetconnect.services.DemandeService;

@RestController
@RequestMapping("/demande")
public class DemandeController {
    @Autowired
    private DemandeService demandeService;
    
    @Autowired
    private EtudiantRepository etudiantRepository;

    @GetMapping
    public List<Demande> getAllDemandes() {
        return demandeService.findAll();
    }
    // Récupérer une demande spécifique de l'étudiant connecté
    @GetMapping("/etudiant/{etudiantId}")
    public ResponseEntity<Demande> getDemandeById(
            @PathVariable 
             Long etudiantId) {
        
        Demande demande = demandeService.findByIdAndEtudiantId( etudiantId);
        
        if (demande == null) {
            return ResponseEntity.notFound().build();
        }
        
        return ResponseEntity.ok(demande);
    }

    @GetMapping("/{id}")
    public Demande getDemandeById(@PathVariable int id) {
        return demandeService.findById(id);
    }

    @PostMapping
    public ResponseEntity<?> createDemande(@RequestBody Demande demandeRequest) {
        try {
            // Vérifiez que l'étudiant existe
            Optional<Etudiant> etudiant = etudiantRepository.findById(demandeRequest.getEtudiant().getId());
            if (etudiant.isEmpty()) {
                return ResponseEntity.badRequest().body("L'étudiant spécifié n'existe pas");
            }

            // Créez une nouvelle demande
            Demande nouvelleDemande = new Demande();
            nouvelleDemande.setEntreprisenom(demandeRequest.getEntreprisenom());
            nouvelleDemande.setDateDebut(demandeRequest.getDateDebut());
            nouvelleDemande.setDateFin(demandeRequest.getDateFin());
            nouvelleDemande.setType(demandeRequest.getType());
            nouvelleDemande.setStatus(DemandeStatus.EN_ATTENTE);
            
            // Associez l'étudiant existant
            nouvelleDemande.setEtudiant(etudiant.get());

            Demande savedDemande = demandeService.save(nouvelleDemande);
            return ResponseEntity.ok(savedDemande);
            
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                   .body("Erreur lors de la création: " + e.getMessage());
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity updateDemande(@PathVariable int id, @RequestBody Demande demande) {
        return ResponseEntity.ok(demandeService.update(id,demande));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteDemande(@PathVariable int id) {
        boolean isDeleted = demandeService.delete(id);
        if(isDeleted) {
            return ResponseEntity.ok("Demande deleted " + id);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Demande with id " + id + " not found.");
        }
    }
    @GetMapping("/stat/stages-valides")
    public long getTotalStagesValides() {
        return demandeService.countStagesValides();
    }

    @GetMapping("/stat/stages-echoues")
    public long getTotalStagesEchoues() {
        return demandeService.countStagesEchoues();
    }
}