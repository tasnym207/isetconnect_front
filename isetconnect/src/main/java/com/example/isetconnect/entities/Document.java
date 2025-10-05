package com.example.isetconnect.entities;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

@Entity
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    
    private String nom;
    @Enumerated(EnumType.STRING)
    private TypeDocument type; 
    private String cheminFichier;
    
    @Temporal(TemporalType.TIMESTAMP)
    private Date dateUpload;
    
    private Long taille; 
    private String format; 
    private String description;
    private boolean visible = true;
    
    
    @ManyToOne
    @JoinColumn(name = "admin_id")
    private Administrateur uploadPar;

    @ManyToOne
    @JoinColumn(name ="etudiant_id")
    @JsonBackReference
    private Etudiant etudiant;
    public Document() {
        this.dateUpload = new Date();
    }

    public Document(String nom,  TypeDocument type, String cheminFichier, String format, Long taille, String description) {
        this();
        this.nom = nom;
        this.type = type;
        this.cheminFichier = cheminFichier;
        this.format = format;
        this.taille = taille;
        this.description = description;
    }

    // Getters et Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

 

    public TypeDocument getType() {
		return type;
	}

	public void setType(TypeDocument type) {
		this.type = type;
	}

	public String getCheminFichier() {
        return cheminFichier;
    }

    public void setCheminFichier(String cheminFichier) {
        this.cheminFichier = cheminFichier;
    }

    public Date getDateUpload() {
        return dateUpload;
    }

    public void setDateUpload(Date dateUpload) {
        this.dateUpload = dateUpload;
    }

    public Long getTaille() {
        return taille;
    }

    public void setTaille(Long taille) {
        this.taille = taille;
    }

    public String getFormat() {
        return format;
    }

    public void setFormat(String format) {
        this.format = format;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isVisible() {
        return visible;
    }

    public void setVisible(boolean visible) {
        this.visible = visible;
    }

    public Administrateur getUploadPar() {
        return uploadPar;
    }

    public void setUploadPar(Administrateur uploadPar) {
        this.uploadPar = uploadPar;
    }

	public Etudiant getEtudiant() {
		return etudiant;
	}

	public void setEtudiant(Etudiant etudiant) {
		this.etudiant = etudiant;
	}
    
}