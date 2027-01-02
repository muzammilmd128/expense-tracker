package com.example.expensetracker.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Equal-split maths. Plain Java, so it can be tested without Spring. */
public final class SplitCalculator {

    public record Payment(Long payerId, BigDecimal amount) {}

    public record Transfer(Long fromId, Long toId, BigDecimal amount) {}

    private SplitCalculator() {}

    /** Net balance per member: positive = is owed money, negative = owes money. Sums to zero. */
    public static Map<Long, BigDecimal> balances(List<Long> memberIds, List<Payment> payments) {
        Map<Long, Long> paise = new LinkedHashMap<>();
        memberIds.forEach(id -> paise.put(id, 0L));

        int n = memberIds.size();
        int next = 0; // rotates who absorbs the leftover paise
        for (Payment p : payments) {
            long total = p.amount().movePointRight(2).longValueExact();
            paise.merge(p.payerId(), total, Long::sum);

            long share = total / n;
            long leftover = total % n;
            for (Long id : memberIds) {
                paise.merge(id, -share, Long::sum);
            }
            for (int i = 0; i < leftover; i++) {
                paise.merge(memberIds.get(next), -1L, Long::sum);
                next = (next + 1) % n;
            }
        }

        Map<Long, BigDecimal> result = new LinkedHashMap<>();
        paise.forEach((id, value) -> result.put(id, BigDecimal.valueOf(value, 2)));
        return result;
    }

    /** Greedy settle-up: the biggest debtor pays the biggest creditor, at most n - 1 transfers. */
    public static List<Transfer> settle(Map<Long, BigDecimal> balances) {
        Map<Long, BigDecimal> open = new LinkedHashMap<>(balances);
        List<Transfer> transfers = new ArrayList<>();
        while (!open.isEmpty()) {
            var creditor = open.entrySet().stream().max(Map.Entry.comparingByValue()).orElseThrow();
            var debtor = open.entrySet().stream().min(Map.Entry.comparingByValue()).orElseThrow();
            BigDecimal amount = creditor.getValue().min(debtor.getValue().negate());
            if (amount.signum() <= 0) break;

            Long to = creditor.getKey();
            Long from = debtor.getKey();
            transfers.add(new Transfer(from, to, amount));
            open.merge(to, amount.negate(), BigDecimal::add);
            open.merge(from, amount, BigDecimal::add);
        }
        return transfers;
    }
}
