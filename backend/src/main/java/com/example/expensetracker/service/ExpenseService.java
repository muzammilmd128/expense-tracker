package com.example.expensetracker.service;

import com.example.expensetracker.dto.ExpenseRequest;
import com.example.expensetracker.dto.ExpenseResponse;
import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.repository.ExpenseRepository;
import com.example.expensetracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    // Helper – get the currently logged-in user
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public ExpenseResponse createExpense(ExpenseRequest request) {
    User user = getCurrentUser();

    Expense expense = Expense.builder()
            .description(request.getDescription())
            .amount(request.getAmount())
            .paidBy(user)
            .expenseDate(request.getExpenseDate() != null ? request.getExpenseDate() : LocalDate.now())
            .categoryName(request.getCategory())   // this part is already correct
            .build();

    expense = expenseRepository.save(expense);

    return mapToResponse(expense, expense.getCategoryName());
}

    public List<ExpenseResponse> getMyExpenses() {
    User user = getCurrentUser();
    return expenseRepository.findByPaidByOrderByExpenseDateDesc(user)
            .stream()
            .map(e -> mapToResponse(e, e.getCategoryName()))  // ← use the real category
            .collect(Collectors.toList());
}

    public void deleteExpense(Long id) {
        User user = getCurrentUser();
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        // Security check – only owner can delete
        if (!expense.getPaidBy().getId().equals(user.getId())) {
            throw new RuntimeException("You are not allowed to delete this expense");
        }

        expenseRepository.delete(expense);
    }

    private ExpenseResponse mapToResponse(Expense expense, String category) {
        return ExpenseResponse.builder()
                .id(expense.getId())
                .description(expense.getDescription())
                .amount(expense.getAmount())
                .category(category)
                .expenseDate(expense.getExpenseDate())
                .createdAt(expense.getCreatedAt())
                .build();
    }
}