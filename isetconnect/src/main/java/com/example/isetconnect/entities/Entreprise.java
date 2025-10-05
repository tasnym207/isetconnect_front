package com.example.isetconnect.entities;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class Entreprise {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nom;
    private String secteur;
    private String adresse;
    private String emailRH; // Changed to lowercase
    private String motdepasse;
    @Column(columnDefinition = "VARCHAR(20) DEFAULT 'ENTREPRISE'")
    private String role;
   /* @OneToMany(mappedBy = "entreprise", cascade = CascadeType.ALL)
    private List<Demande> demandes;*/
    public Entreprise() {
        super();
        this.role="ENTREPRISE";
    }
    public Entreprise(String nom, String secteur, String adresse, String EmailRH) {
        super();
    }

   /* public void setDemandes(List<Demande> demandes) {
        this.demandes = demandes;
    }
    public List<Demande> getDemandes() {
        return demandes;
    }*/

    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getNom() {
        return nom;
    }
    public void setNom(String nom) {
        this.nom = nom;
    }
    public String getSecteur() {
        return secteur;
    }
    public void setSecteur(String secteur) {
        this.secteur = secteur;
    }
    public String getAdresse() {
        return adresse;
    }
    public void setAdresse(String adresse) {
        this.adresse = adresse;
    }
    public String getEmailRH() {
        return emailRH;
    }
    public void setEmailRH(String emailRH) {
        emailRH = emailRH;
    }
	public String getMotdepasse() {
		return motdepasse;
	}
	public void setMotdepasse(String motdepasse) {
		this.motdepasse = motdepasse;
	}
	public String getRole() {
		return role;
	}
	public void setRole(String role) {
		this.role = role;
	}


}
