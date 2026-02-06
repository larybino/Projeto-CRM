package laryssa.bino.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Size;
import laryssa.bino.backend.model.enums.Status;
import lombok.Data;

@Entity
@Table(name = "clientes")
@Data
public class Cliente {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    private String email;
    @Size(min = 10, max = 11, message = "O telefone deve ter entre 10 e 11 dígitos")
    private String telefone;
    private String empresa;
    @Enumerated(EnumType.STRING)
    private Status status = Status.ATIVO;
}
