package laryssa.bino.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import laryssa.bino.backend.model.Oportunidade;

public interface OportunidadeRepository extends JpaRepository<Oportunidade, Long> {
    
}
