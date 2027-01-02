package com.example.expensetracker.service;

import com.example.expensetracker.service.SplitCalculator.Payment;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class SplitCalculatorTest {

    @Test
    void splitsEquallyAndSettles() {
        var balances = SplitCalculator.balances(List.of(1L, 2L, 3L),
                List.of(new Payment(1L, new BigDecimal("100.00"))));

        assertEquals(new BigDecimal("66.66"), balances.get(1L));
        assertEquals(new BigDecimal("-33.33"), balances.get(2L));
        assertEquals(new BigDecimal("-33.33"), balances.get(3L));
        assertEquals(2, SplitCalculator.settle(balances).size());
    }
}
