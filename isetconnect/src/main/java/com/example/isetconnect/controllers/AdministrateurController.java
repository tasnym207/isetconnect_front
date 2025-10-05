package com.example.isetconnect.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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

import com.example.isetconnect.entities.Document;
import com.example.isetconnect.entities.Etudiant;
import com.example.isetconnect.services.AdministrateurService;

@RestController
@RequestMapping("/api/gestionadmin")
public class AdministrateurController {

    private final AdministrateurService administrateurService;

    @Autowired
    public AdministrateurController(AdministrateurService administrateurService) {
        this.administrateurService = administrateurService;
    }

    // Gestion des étudiants
    @GetMapping("/etudiants")
    public List<Etudiant> getAllEtudiants() {
        return administrateurService.getAllEtudiant();
    }
    @GetMapping("/count")
    public long etudiantCount() {
        return administrateurService.etudiantCount();
    }
    @PostMapping("/etudiants/create")
    public ResponseEntity<Etudiant> ajouterEtudiant(@RequestBody Etudiant etudiant) {
        Etudiant nouvelEtudiant = administrateurService.ajouterEtudiant(etudiant);
        return ResponseEntity.ok(nouvelEtudiant);
    }

    @DeleteMapping("/etudiants/delete/{id}")
    public ResponseEntity<Void> supprimerEtudiant(@PathVariable Long id) {
        administrateurService.supprimerEtudiant(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/etudiants")
    public ResponseEntity<Etudiant> editerEtudiant(@RequestBody Etudiant etudiant) {
        Etudiant etudiantModifie = administrateurService.editerEtudiant(etudiant);
        return ResponseEntity.ok(etudiantModifie);
    }

    // Diffusion des informations
    @PostMapping("/emplois")
    public ResponseEntity<Document> diffuserEmploi(@RequestBody Document document) {
        Document documentDiffuse = administrateurService.diffuserEmploi(document);
        return ResponseEntity.ok(documentDiffuse);
    }
    
    // Diffusion des informations
    @PostMapping("/pv")
    public ResponseEntity<Document> diffuserPv(@RequestBody Document document) {
        Document documentDiffuse = administrateurService.diffuserPV(document);
        return ResponseEntity.ok(documentDiffuse);
    }
    

    // Gestion des demandes de stage
    @PutMapping("/demandes/{id}/accepter")
    public ResponseEntity<Void> accepterDemandeStage(
            @PathVariable int id,
            @RequestParam String commentaire) {
        administrateurService.accepterDemandeStage(id, commentaire);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/demandes/{id}/refuser")
    public ResponseEntity<Void> refuserDemandeStage(
            @PathVariable int id,
            @RequestParam String raison) {
        administrateurService.refuserDemandeStage(id, raison);
        return ResponseEntity.ok().build();
    }
}