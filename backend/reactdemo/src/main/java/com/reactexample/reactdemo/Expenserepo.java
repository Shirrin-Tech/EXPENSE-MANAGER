package com.reactexample.reactdemo;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.domain.Sort;
import java.util.List;

public interface Expenserepo extends MongoRepository<Expense, String> {

    List<Expense> findByCategoryIgnoreCase(String category, Sort sort);

}