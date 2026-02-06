package laryssa.bino.backend.model;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import laryssa.bino.backend.model.enums.Estagio;
import lombok.Data;

@Entity
@Table(name = "oportunidades")
@Data
public class Oportunidade {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String titulo;
    private Double valor;
    @Enumerated(EnumType.STRING)
    private Estagio estagio;
    private LocalDateTime dataPrevistaFechamento;
    @ManyToOne
    @JoinColumn(name = "cliente_id")
    private Cliente cliente;
}
