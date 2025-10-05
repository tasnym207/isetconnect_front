package com.example.isetconnect.controllers;

import java.util.List;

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

import com.example.isetconnect.entities.Entreprise;
import com.example.isetconnect.services.EntrepriseService;

@RestController
@RequestMapping("/entreprise")
public class EntrepriseController {
    @Autowired
    private EntrepriseService entrepriseService;

    @GetMapping
    public List<Entreprise> getAllEntreprises() {
        return entrepriseService.getAllEntreprises();
    }

    @GetMapping("/{id}")
    public Entreprise getEntrepriseById(@PathVariable int id) {
        return entrepriseService.getEntrepriseById(id);
    }

    @PostMapping
    public ResponseEntity<Entreprise> createEntreprise(@RequestBody Entreprise entreprise) {
        return ResponseEntity.ok(entrepriseService.addEntreprise(entreprise));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity updateEntreprise(@PathVariable int id, @RequestBody Entreprise entreprise) {
        return ResponseEntity.ok(entrepriseService.updateEntreprise(id,entreprise));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEntreprise(@PathVariable int id) {
        boolean isDeleted = entrepriseService.deleteEntreprise(id);
        if(isDeleted) {
            return ResponseEntity.ok("Entreprise deleted " + id);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Entreprise with id " + id + " not found.");
        }
    }
}