package com.example.isetconnect.repositories;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.isetconnect.entities.Demande;

@Repository
public interface DemandeRepository extends JpaRepository<Demande, Integer> {
	 Optional<Demande> findByEtudiantId( Long etudiantId);
}
