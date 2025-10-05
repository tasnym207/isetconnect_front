package com.example.isetconnect.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.isetconnect.entities.Document;
import com.example.isetconnect.entities.TypeDocument;

public interface DocumentRepository extends JpaRepository<Document,Integer>{
    List<Document> findByType(TypeDocument type);
	    List<Document> findByVisibleTrue();
}
