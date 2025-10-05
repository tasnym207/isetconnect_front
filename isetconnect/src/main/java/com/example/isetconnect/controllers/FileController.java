package com.example.isetconnect.controllers;


import com.example.isetconnect.services.FileStorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/api/files")
public class FileController {

    private final FileStorageService fileStorageService;

    @Autowired
    public FileController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    @PostMapping("/upload")
    public ResponseEntity<String> uploadFile(@RequestParam("file") MultipartFile file) {
        try {
            String filePath = fileStorageService.storeFile(file);
            return ResponseEntity.ok()
                    .body("{\"message\":\"Fichier uploadé avec succès\", \"path\":\"" + filePath + "\"}");
        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body("{\"error\":\"Échec de l'upload: " + e.getMessage() + "\"}");
        }
    }

    @GetMapping("/download")
    public ResponseEntity<Resource> downloadFile(@RequestParam String filePath) {
        try {
            byte[] fileContent = fileStorageService.loadFileAsBytes(filePath);
            Path path = Paths.get(filePath);
            Resource resource = new UrlResource(path.toUri());

            return ResponseEntity.ok()
                    .contentType(MediaType.APPLICATION_OCTET_STREAM)
                    .header(HttpHeaders.CONTENT_DISPOSITION, 
                            "attachment; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);
        } catch (IOException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/delete")
    public ResponseEntity<String> deleteFile(@RequestParam String filePath) {
        try {
            fileStorageService.deleteFile(filePath);
            return ResponseEntity.ok()
                    .body("{\"message\":\"Fichier supprimé avec succès\"}");
        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body("{\"error\":\"Échec de la suppression: " + e.getMessage() + "\"}");
        }
    }

    @GetMapping("/view")
    public ResponseEntity<byte[]> viewFile(@RequestParam String filePath) {
        try {
            byte[] fileContent = fileStorageService.loadFileAsBytes(filePath);
            Path path = Paths.get(filePath);
            String contentType = Files.probeContentType(path);
            System.out.println(path);

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .header(HttpHeaders.CONTENT_DISPOSITION, 
                            "inline; filename=\"" + path.getFileName().toString() + "\"")
                    .body(fileContent);
        } catch (IOException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
