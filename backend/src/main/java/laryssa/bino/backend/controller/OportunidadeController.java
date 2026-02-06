package laryssa.bino.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import laryssa.bino.backend.model.Oportunidade;
import laryssa.bino.backend.service.OportunidadeService;

@RestController
@RequestMapping("/oportunidades")
@CrossOrigin
public class OportunidadeController {
     @Autowired
    private OportunidadeService oportunidadeService;

    @PostMapping
    public Oportunidade create(@RequestBody Oportunidade oportunidade) {
        return oportunidadeService.create(oportunidade);
    }

    @PutMapping("/{id}")
    public Oportunidade update(@PathVariable("id") Long id, @RequestBody Oportunidade oportunidade) {
        return oportunidadeService.update(id, oportunidade);
    }

    @GetMapping
    public List<Oportunidade> findAll() {
        return oportunidadeService.findAll();
    }

    @GetMapping("/{id}")
    public Oportunidade findById(@PathVariable("id") Long id) {
        return oportunidadeService.findById(id);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Long id) {
        oportunidadeService.delete(id);
    }

}
