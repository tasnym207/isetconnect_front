package com.example.isetconnect.controllers;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.isetconnect.entities.Document;
import com.example.isetconnect.entities.Etudiant;
import com.example.isetconnect.repositories.DocumentRepository;
import com.example.isetconnect.repositories.EtudiantRepository;
import com.example.isetconnect.services.DocumentService;
import com.example.isetconnect.services.FileStorageService;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "http://localhost:4200", allowedHeaders = "*", allowCredentials = "true")
public class DocumentController {

    private final DocumentService documentService;
    private final FileStorageService fileStorageService;
    private final DocumentRepository documentRepository;
    private final EtudiantRepository etudiantRepository;

    @Autowired
    public DocumentController(DocumentService documentService, FileStorageService fileStorageService,DocumentRepository documentRepository,EtudiantRepository etudiantRepository) {
        this.documentService = documentService;
        this.fileStorageService = fileStorageService;
        this.documentRepository=documentRepository;
        this.etudiantRepository=etudiantRepository;
    }

    // Téléversement (Upload)
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Document> uploadDocument(
            @RequestParam("file") MultipartFile file,
            @RequestParam String type,
            @RequestParam(required = false) String description) {
        try {
            Document document = documentService.uploadDocument(file, type, description);
            return ResponseEntity.status(HttpStatus.CREATED).body(document);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
   /* @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Document> uploadDocument(
        @RequestParam("file") MultipartFile file,
        @RequestParam String type,
        @RequestParam(required = false) String description,
        @RequestParam Long etudiantId) {  // Vérifiez ici si ce paramètre est requis
        try {
            // Vérifiez si l'étudiant existe
            Optional<Etudiant> etudiant = etudiantRepository.findById(etudiantId);
            if (etudiant.isEmpty()) {
                return ResponseEntity.badRequest().body(null);  // Retourner une erreur si l'étudiant n'existe pas
            }

            // Créer et enregistrer le document
            Document document = documentService.uploadDocument(file, type, description, etudiantId);

            // Retourner la réponse avec le document créé
            return ResponseEntity.status(HttpStatus.CREATED).body(document);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();  // Erreur si problème d'upload
        }
    }*/





    // Téléchargement (Download)
    @GetMapping("/{id}/download")
    public ResponseEntity<byte[]> downloadDocument(@PathVariable int id) {
        try {
            Document document = documentService.getDocumentById(id);
            byte[] fileContent = fileStorageService.loadFileAsBytes(document.getCheminFichier());

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.parseMediaType(document.getFormat()));
            headers.setContentDispositionFormData("attachment", document.getNom());

            return new ResponseEntity<>(fileContent, headers, HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    // Récupération des informations
    @GetMapping("/{id}")
    public ResponseEntity<Document> getDocument(@PathVariable int id) {
        try {
            Document document = documentService.getDocumentById(id);
            return ResponseEntity.ok(document);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping
    public ResponseEntity<List<Document>> getAllDocuments() {
        List<Document> documents = documentService.getAllDocuments();
        return ResponseEntity.ok(documents);
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<Document>> getDocumentsByType(@PathVariable String type) {
        List<Document> documents = documentService.getDocumentsByType(type);
        return ResponseEntity.ok(documents);
    }

    // Gestion de visibilité
    @PatchMapping("/{id}/visibility")
    public ResponseEntity<Void> toggleVisibility(@PathVariable int id) {
        documentService.toggleVisibility(id);
        return ResponseEntity.noContent().build();
    }

    // Suppression
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDocument(@PathVariable int id) {
        try {
            documentService.deleteDocument(id);
            return ResponseEntity.noContent().build();
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Documents visibles pour les étudiants
    @GetMapping("/visible")
    public ResponseEntity<List<Document>> getVisibleDocuments() {
        List<Document> documents = documentService.getDocumentsForStudents();
        return ResponseEntity.ok(documents);
    }
    @GetMapping("/test-path/{id}")
    public ResponseEntity<String> testFilePath(@PathVariable int id) {
        Document document = documentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Document non trouvé"));
        
        // Test d'affichage côté serveur
        System.out.println("TEST SERVEUR - Chemin fichier depuis DB: " + document.getCheminFichier());
        
        // Test de conversion chemin
        String convertedPath = document.getCheminFichier().replace("\\", "/");
        System.out.println("TEST SERVEUR - Chemin converti: " + convertedPath);
        
      
        
        return ResponseEntity.ok("Tests terminés. Voir les logs serveur.");
    }
}