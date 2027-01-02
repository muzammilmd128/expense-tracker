package com.example.expensetracker.dto;

import java.math.BigDecimal;
import java.util.List;

public record BalanceResponse(List<MemberBalance> balances, List<Settlement> settlements) {

    public record MemberBalance(Long userId, String name, BigDecimal balance) {}

    public record Settlement(String from, String to, BigDecimal amount) {}
}
