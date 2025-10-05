package com.example.isetconnect.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.isetconnect.entities.Administrateur;

public interface AdministrateurRepository extends JpaRepository<Administrateur,Integer>{
	Administrateur findByEmail(String email);
}
