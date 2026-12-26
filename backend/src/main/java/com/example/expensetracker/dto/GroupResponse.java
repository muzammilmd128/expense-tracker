package com.example.expensetracker.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class GroupResponse {
    private Long id;
    private String name;
    private String description;
    private String inviteCode;
    private String createdByName;
    private LocalDateTime createdAt;
    private int memberCount;
}