package com.example.isetconnect.services;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class FileStorageService {

    private final Path rootLocation = Paths.get("uploads");

   /* public String storeFile(MultipartFile file) throws IOException {
        if (file.isEmpty()) throw new RuntimeException("Fichier vide");
        
        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path targetLocation = this.rootLocation.resolve(fileName);
        
        Files.createDirectories(rootLocation);
        Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
        
        return targetLocation.toString();
    }*/
    
    public String storeFile(MultipartFile file) throws IOException {
        String fileName = file.getOriginalFilename();
        String uniqueFileName = UUID.randomUUID() + "_" + fileName;

        // Utiliser un slash (/) pour le chemin relatif
        Path targetLocation = Paths.get("uploads").resolve(uniqueFileName);

        // Créer le répertoire si nécessaire
        Files.createDirectories(targetLocation.getParent());

        // Copier le fichier
        Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

        // Retourner le chemin avec un slash
        return "uploads/" + uniqueFileName;
    }


    public void deleteFile(String filePath) throws IOException {
        Files.deleteIfExists(Paths.get(filePath));
    }
 // Ajoutez cette méthode à votre FileStorageService
    public byte[] loadFileAsBytes(String filePath) throws IOException {
        Path path = Paths.get(filePath);
        return Files.readAllBytes(path);
    }
}
