package com.reactexample.reactdemo;

import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/expenses")
public class Controller {

    private final Expenserepo repo;

    public Controller(Expenserepo repo) {
        this.repo = repo;
    }

    @PostMapping
    public Expense addExpense(@RequestBody Expense e) {
        return repo.save(e);
    }

    @GetMapping
    public List<Expense> getAll() {
        return repo.findAll();
    }

    @PutMapping("/{id}")
    public Expense update(@PathVariable String id, @RequestBody Expense e) {
        e.setId(id);
        return repo.save(e);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        repo.deleteById(id);
    }


    @GetMapping("/category/{category}")
    public List<Expense> getByCategory(@PathVariable String category) {
        return repo.findByCategoryIgnoreCase(category, Sort.by(Sort.Direction.ASC, "amount"));
}
}