package com.example.expense;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@CrossOrigin(origins = "*")
public class ExpenseController {

    List<Expense> expenses = new ArrayList<>();
    int idCounter = 1;

    @GetMapping("/expenses")
    public List<Expense> getExpenses() {
        return expenses;
    }

    @PostMapping("/add")
    public void addExpense(@RequestBody Map<String, String> data) {
        String name = data.get("name");
        double amount = Double.parseDouble(data.get("amount"));

        expenses.add(new Expense(idCounter++, name, amount));
    }

    @DeleteMapping("/delete/{id}")
    public void deleteExpense(@PathVariable int id) {
        expenses.removeIf(e -> e.getId() == id);
    }
}
