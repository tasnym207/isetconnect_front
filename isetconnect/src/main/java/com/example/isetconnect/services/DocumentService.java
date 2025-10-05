package com.example.isetconnect.services;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.example.isetconnect.entities.Document;
import com.example.isetconnect.entities.Etudiant;
import com.example.isetconnect.entities.TypeDocument;
import com.example.isetconnect.repositories.DocumentRepository;
import com.example.isetconnect.repositories.EtudiantRepository;

@Service
@Transactional
public class DocumentService {
    @Autowired
    private EtudiantRepository etudiantRepository;
    private final DocumentRepository documentRepository;
    private final FileStorageService fileStorageService; // Service pour stocker les fichiers physiquement

    public DocumentService(DocumentRepository documentRepository, FileStorageService fileStorageService) {
        this.documentRepository = documentRepository;
        this.fileStorageService = fileStorageService;
    }

    // 1. Téléversement (Upload)
    public Document uploadDocument(MultipartFile file, String type, String description) throws IOException {
        String filePath = fileStorageService.storeFile(file); // Stockage physique du fichier
        
        Document document = new Document();
        document.setNom(file.getOriginalFilename());
        document.setType(TypeDocument.valueOf(type));;
        document.setCheminFichier(filePath);
        document.setFormat(file.getContentType());
        document.setTaille(file.getSize());
        document.setDescription(description);
        document.setVisible(true); // Par défaut visible
       

        return documentRepository.save(document);
    }
   /* public Document uploadDocument(MultipartFile file, String type, String description, Long etudiantId) throws IOException {
        // Stockage physique du fichier
        String filePath = fileStorageService.storeFile(file);
        
        // Récupérer l'étudiant depuis l'ID
        Optional<Etudiant> etudiant = etudiantRepository.findById(etudiantId);
        if (etudiant.isEmpty()) {
            throw new IllegalArgumentException("L'étudiant avec l'ID " + etudiantId + " n'existe pas.");
        }

        // Créer un nouvel objet Document
        Document document = new Document();
        document.setNom(file.getOriginalFilename());
        document.setType(TypeDocument.valueOf(type)); // Assurez-vous que 'type' correspond à un TypeDocument valide
        document.setCheminFichier(filePath);
        document.setFormat(file.getContentType());
        document.setTaille(file.getSize());
        document.setDescription(description);
        document.setVisible(true); // Par défaut visible
        document.setEtudiant(etudiant.get()); // Associer l'objet Etudiant récupéré
        
        // Sauvegarder le document dans la base de données
        return documentRepository.save(document);
    }*/

    // 2. Récupération
    public Document getDocumentById(int id) {
        return documentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document non trouvé"));
    }

    public List<Document> getAllDocuments() {
        return documentRepository.findAll();
    }

    // Version accepting String with conversion
    public List<Document> getDocumentsByType(String typeString) {
        try {
            TypeDocument type = TypeDocument.valueOf(typeString.toUpperCase());
            return documentRepository.findByType(type);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid document type: " + typeString);
        }
    }

    // 3. Gestion de visibilité
    public void toggleVisibility(int id) {
        Document document = getDocumentById(id);
        document.setVisible(!document.isVisible());
        documentRepository.save(document);
    }

    // 4. Suppression
    public void deleteDocument(int id) throws IOException {
        Document document = getDocumentById(id);
        fileStorageService.deleteFile(document.getCheminFichier()); // Supprime le fichier physique
        documentRepository.delete(document);
    }

    // 5. Métiers spécifiques
    public List<Document> getDocumentsForStudents() {
        return documentRepository.findByVisibleTrue();
    }
}