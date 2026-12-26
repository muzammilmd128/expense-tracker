package com.example.expensetracker.repository;

import com.example.expensetracker.entity.ExpenseGroup;
import com.example.expensetracker.entity.GroupMember;
import com.example.expensetracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface GroupMemberRepository extends JpaRepository<GroupMember, Long> {
    List<GroupMember> findByUser(User user);
    List<GroupMember> findByGroup(ExpenseGroup group);
    Optional<GroupMember> findByGroupAndUser(ExpenseGroup group, User user);
    boolean existsByGroupAndUser(ExpenseGroup group, User user);
}