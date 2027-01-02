package com.example.expensetracker.service;

import com.example.expensetracker.dto.ExpenseRequest;
import com.example.expensetracker.dto.ExpenseResponse;
import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.ExpenseGroup;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.repository.ExpenseRepository;
import com.example.expensetracker.repository.GroupMemberRepository;
import com.example.expensetracker.repository.GroupRepository;
import com.example.expensetracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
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
private final GroupRepository groupRepository;      
private final GroupMemberRepository groupMemberRepository; 

    // Helper – get the currently logged-in user
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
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
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Expense not found"));

        // Security check – only owner can delete
        if (!expense.getPaidBy().getId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You are not allowed to delete this expense");
        }

        expenseRepository.delete(expense);
    }

    private ExpenseResponse mapToResponse(Expense expense, String category) {
        return ExpenseResponse.builder()
                .id(expense.getId())
                .description(expense.getDescription())
                .amount(expense.getAmount())
                .category(category)
                .paidByName(expense.getPaidBy().getFullName())
                .expenseDate(expense.getExpenseDate())
                .createdAt(expense.getCreatedAt())
                .build();
    }

    public ExpenseResponse createGroupExpense(Long groupId, ExpenseRequest request) {
    User user = getCurrentUser();

    ExpenseGroup group = groupRepository.findById(groupId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Group not found"));

    // Check user is member
    if (!groupMemberRepository.existsByGroupAndUser(group, user)) {
        throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You are not a member of this group");
    }

    Expense expense = Expense.builder()
            .description(request.getDescription())
            .amount(request.getAmount())
            .paidBy(user)
            .group(group)                          // ← this makes it a shared expense
            .expenseDate(request.getExpenseDate() != null ? request.getExpenseDate() : LocalDate.now())
            .categoryName(request.getCategory())
            .build();

    expense = expenseRepository.save(expense);
    return mapToResponse(expense, request.getCategory());
}

public List<ExpenseResponse> getGroupExpenses(Long groupId) {
    User user = getCurrentUser();
    ExpenseGroup group = groupRepository.findById(groupId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Group not found"));

    if (!groupMemberRepository.existsByGroupAndUser(group, user)) {
        throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You are not a member of this group");
    }

    return expenseRepository.findByGroupOrderByExpenseDateDesc(group)
            .stream()
            .map(e -> mapToResponse(e, e.getCategoryName() != null ? e.getCategoryName() : "General"))
            .collect(Collectors.toList());
}
    
}