package com.example.expensetracker.controller;

import com.example.expensetracker.dto.ExpenseRequest;
import com.example.expensetracker.dto.ExpenseResponse;
import com.example.expensetracker.service.ExpenseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
public class ExpenseController {

    private final ExpenseService expenseService;

    @PostMapping
    public ResponseEntity<ExpenseResponse> create(@Valid @RequestBody ExpenseRequest request) {
        return ResponseEntity.ok(expenseService.createExpense(request));
    }

    @GetMapping
    public ResponseEntity<List<ExpenseResponse>> getMyExpenses() {
        return ResponseEntity.ok(expenseService.getMyExpenses());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        expenseService.deleteExpense(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/group/{groupId}")
public ResponseEntity<ExpenseResponse> createGroupExpense(
        @PathVariable Long groupId,
        @Valid @RequestBody ExpenseRequest request) {
    return ResponseEntity.ok(expenseService.createGroupExpense(groupId, request));
}

@GetMapping("/group/{groupId}")
public ResponseEntity<List<ExpenseResponse>> getGroupExpenses(@PathVariable Long groupId) {
    return ResponseEntity.ok(expenseService.getGroupExpenses(groupId));
}
}