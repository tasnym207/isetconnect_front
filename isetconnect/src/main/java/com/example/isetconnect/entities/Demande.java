package com.example.isetconnect.entities;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Demande {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private Date DateDebut;
    private Date DateFin;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypeDemande type;
    @Enumerated(EnumType.STRING)
    private DemandeStatus status = DemandeStatus.EN_ATTENTE; // Valeur par défaut
    private String entreprisenom;
    private Long NbreStageValide;
    private Long NbreStageEchouee;
    private String commentaire;

    @ManyToOne
    @JoinColumn(name = "etudiant_id")
    private Etudiant etudiant;

    /*@ManyToOne
    @JoinColumn(name = "entreprise_id")
    private Entreprise entreprise;*/

    public Demande() {
        super();
    }

    /*public Entreprise getEntreprise() {
        return entreprise;
    }
    public void setEntreprise(Entreprise entreprise) {
        this.entreprise = entreprise;
    }*/

    public Etudiant getEtudiant() {
        return etudiant;
    }
    public void setEtudiant(Etudiant etudiant) {
        this.etudiant = etudiant;
    }

    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    public Date getDateDebut() {
        return DateDebut;
    }
    public void setDateDebut(Date dateDebut) {
        DateDebut = dateDebut;
    }
    public Date getDateFin() {
        return DateFin;
    }
    public void setDateFin(Date dateFin) {
        DateFin = dateFin;
    }
    public TypeDemande  getType() {
        return type;
    }
    public void setType(TypeDemande  type) {
        this.type = type;
    }
    public Long getNbreStageValide() {
        return NbreStageValide;
    }
    public void setNbreStageValide(Long nbreStageValide) {
        NbreStageValide = nbreStageValide;
    }
    public Long getNbreStageEchouee() {
        return NbreStageEchouee;
    }
    public void setNbreStageEchouee(Long nbreStageEchouee) {
        NbreStageEchouee = nbreStageEchouee;
    }

	public DemandeStatus getStatus() {
		return status;
	}

	public void setStatus(DemandeStatus status) {
		this.status = status;
	}

	public String getCommentaire() {
		return commentaire;
	}

	public void setCommentaire(String commentaire) {
		this.commentaire = commentaire;
	}

	public String getEntreprisenom() {
		return entreprisenom;
	}

	public void setEntreprisenom(String entreprisenom) {
		this.entreprisenom = entreprisenom;
	}




}
