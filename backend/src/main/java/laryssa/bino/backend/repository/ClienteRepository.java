package laryssa.bino.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import laryssa.bino.backend.model.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {
    
}
