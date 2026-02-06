package laryssa.bino.backend.service;

import java.util.List;
import java.util.NoSuchElementException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import laryssa.bino.backend.model.Cliente;
import laryssa.bino.backend.model.Oportunidade;
import laryssa.bino.backend.repository.ClienteRepository;
import laryssa.bino.backend.repository.OportunidadeRepository;

@Service
public class OportunidadeService {
    @Autowired
    private OportunidadeRepository oportunidadeRepository;
    @Autowired
    private ClienteRepository clienteRepository;

    public Oportunidade create(Oportunidade oportunidade) {
        if (oportunidade.getCliente() != null && oportunidade.getCliente().getId() != null) {
            Cliente clienteCompleto = clienteRepository.findById(oportunidade.getCliente().getId())
                    .orElseThrow(() -> new NoSuchElementException("Cliente não encontrado"));
            oportunidade.setCliente(clienteCompleto);
        }
        return oportunidadeRepository.save(oportunidade);
    }

    public Oportunidade findById(Long id) {
        Oportunidade oportunidade = oportunidadeRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Oportunidade não encontrada"));
        return oportunidade;
    }

    public Oportunidade update(Long id, Oportunidade oportunidade) {
        Oportunidade existingOportunidade = oportunidadeRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Oportunidade não encontrada"));
        existingOportunidade.setTitulo(oportunidade.getTitulo());
        existingOportunidade.setValor(oportunidade.getValor());
        existingOportunidade.setEstagio(oportunidade.getEstagio());
        existingOportunidade.setDataPrevistaFechamento(oportunidade.getDataPrevistaFechamento());
        existingOportunidade.setCliente(oportunidade.getCliente());
        return oportunidadeRepository.save(existingOportunidade);
    }

    public void delete(Long id) {
        oportunidadeRepository.deleteById(id);
    }

    public List<Oportunidade> findAll() {
        return oportunidadeRepository.findAll();
    }
}
