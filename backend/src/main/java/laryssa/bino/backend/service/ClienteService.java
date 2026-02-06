package laryssa.bino.backend.service;

import java.util.List;
import java.util.NoSuchElementException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import laryssa.bino.backend.model.Cliente;
import laryssa.bino.backend.repository.ClienteRepository;


@Service
public class ClienteService {
    @Autowired
    private ClienteRepository clienteRepository;

    public Cliente create(Cliente cliente) {
        return clienteRepository.save(cliente);
    }

    public Cliente findById(Long id) {
        Cliente cliente= clienteRepository.findById(id).orElseThrow(() -> new NoSuchElementException("Cliente não encontrada"));
        return cliente;
    }

    public Cliente update(Long id, Cliente cliente) {
        Cliente existingCliente= clienteRepository.findById(id).orElseThrow(() -> new NoSuchElementException("Cliente não encontrada"));
            existingCliente.setNome(cliente.getNome());
            existingCliente.setEmail(cliente.getEmail());
            existingCliente.setTelefone(cliente.getTelefone());
            existingCliente.setEmpresa(cliente.getEmpresa());
            existingCliente.setStatus(cliente.getStatus());
            return clienteRepository.save(existingCliente);
    }

    public void delete(Long id) {
        clienteRepository.deleteById(id);
    }

    public List<Cliente> findAll() {
        return clienteRepository.findAll();
    }
}
