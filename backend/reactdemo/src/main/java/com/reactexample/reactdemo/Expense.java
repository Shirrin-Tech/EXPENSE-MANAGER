package com.reactexample.reactdemo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Getter;
import lombok.Setter;

@Document(collection = "expenses")
@Getter
@Setter
public class Expense {

    @Id
    private String id;

    private String title;
    private Integer amount;
    private String category;
}