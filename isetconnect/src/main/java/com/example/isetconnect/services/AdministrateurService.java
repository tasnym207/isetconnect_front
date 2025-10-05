package com.example.isetconnect.services;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.isetconnect.entities.Demande;
import com.example.isetconnect.entities.DemandeStatus;
import com.example.isetconnect.entities.Document;
import com.example.isetconnect.entities.Etudiant;
import com.example.isetconnect.entities.TypeDocument;
import com.example.isetconnect.repositories.DemandeRepository;
import com.example.isetconnect.repositories.DocumentRepository;
import com.example.isetconnect.repositories.OffreRepository;

@Service
@Transactional
public class AdministrateurService {

    private final EtudiantService etudiantService;
    private final OffreRepository offreRepository;
    private final DocumentRepository documentRepository;
    private final DemandeRepository demandeRepository;
   // private final NotificationService notificationService;

    public AdministrateurService(EtudiantService etudiantService,
                               OffreRepository offreRepository,
                               DocumentRepository documentRepository,
                               DemandeRepository demandeRepository) {
        this.etudiantService = etudiantService;
        this.offreRepository = offreRepository;
        this.documentRepository = documentRepository;
        this.demandeRepository = demandeRepository;
       // this.notificationService = notificationService;
    }

    // Gestion des étudiants (délégation au EtudiantService)
    public List<Etudiant> getAllEtudiant() {
    	return etudiantService.findAll();
    }
    public Etudiant ajouterEtudiant(Etudiant etudiant) {
        return etudiantService.save(etudiant);
    }

    public void supprimerEtudiant(Long id) {
        etudiantService.delete(id);
    }

    public Etudiant editerEtudiant( Etudiant etudiant) {
        return etudiantService.update( etudiant);
    }
    
    public long etudiantCount() {
    	return etudiantService.countEtudiants();
    }

    // Diffusion des offres
    /*public void diffuserOffre(Offre offre) {
        offre.setVisible(true); // Marquer l'offre comme visible
        offreRepository.save(offre);
        
        // Ici vous pourriez ajouter une notification aux étudiants
        notificationService.notifierTousEtudiants(
            "Nouvelle offre disponible: " + offre.getTitre(),
            offre.getDescription()
        );
    }*/

    // Diffusion des informations (documents)
    public Document diffuserEmploi(Document document) {
        document.setVisible(true);
        document.setType(TypeDocument.EMPLOI);
        return documentRepository.save(document);
    }
    
    public Document diffuserPV(Document document) {
        document.setVisible(true);
        document.setType(TypeDocument.PV);
        return documentRepository.save(document);
    }

    // Gestion des stages
    public void accepterDemandeStage(int id, String raison) {
        Demande demande = demandeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Demande non trouvée"));
        
        demande.setStatus(DemandeStatus.VALIDEE);
        demande.setCommentaire(raison);
        demandeRepository.save(demande);
        
        /*notificationService.notifierEtudiant(
            demande.getEtudiant().getId(),
            "Demande de stage acceptée",
            "Votre demande de stage a été acceptée. Lettre d'affectation: " + lettreAffectation
        );*/
    }

    public void refuserDemandeStage(int id, String raison) {
        Demande demande = demandeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Demande non trouvée"));
        
        demande.setStatus(DemandeStatus.REJETEE);
        demande.setCommentaire(raison);
        demandeRepository.save(demande);
        
        /*notificationService.notifierEtudiant(
            demande.getEtudiant().getId(),
            "Demande de stage refusée",
            "Votre demande de stage a été refusée. Raison: " + raison
        );*/
    }
}