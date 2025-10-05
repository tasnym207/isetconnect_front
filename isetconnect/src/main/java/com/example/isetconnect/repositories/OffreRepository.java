package com.example.isetconnect.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.isetconnect.entities.Offre;

public interface OffreRepository extends JpaRepository<Offre,Long>{
    List<Offre> findByTitreContainingIgnoreCase(String titre);
    List<Offre> findByType(String type);
   List<Offre> findByActiveTrue();
    long countByActiveTrue();

  
}
