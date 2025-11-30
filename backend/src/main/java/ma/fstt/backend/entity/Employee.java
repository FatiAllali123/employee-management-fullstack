package ma.fstt.backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "employees")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le prénom est obligatoire")
    @Column(name = "first_name", nullable = false)
    private String firstName;

    @NotBlank(message = "Le nom est obligatoire")
    @Column(name = "last_name", nullable = false)
    private String lastName;

    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "L'email doit être valide")
    @Column(name = "email", nullable = false, unique = true)
    private String email;

    @NotNull(message = "Le salaire est obligatoire")
    @Positive(message = "Le salaire doit être positif")
    @Column(name = "salary", nullable = false)
    private Double salary;

    // ✅ NOUVELLE RELATION : Employé créé par un User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by_user_id", nullable = false)
    @JsonIgnore // Ne pas retourner les détails du user dans le JSON
    private User createdBy;

    // ✅ Pour afficher le username du créateur dans le JSON
    @Transient // Ne pas stocker en base
    private String createdByUsername;

    // Méthode appelée après chargement de l'entité
    @PostLoad
    private void onLoad() {
        if (createdBy != null) {
            this.createdByUsername = createdBy.getUsername();
        }
    }
}