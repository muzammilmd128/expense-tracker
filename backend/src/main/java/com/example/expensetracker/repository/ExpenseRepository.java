package com.example.expensetracker.repository;

import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.ExpenseGroup;
import com.example.expensetracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    // Find only the expenses that belong to a specific user
    List<Expense> findByPaidByOrderByExpenseDateDesc(User paidBy);
    List<Expense> findByGroupOrderByExpenseDateDesc(ExpenseGroup group);
}