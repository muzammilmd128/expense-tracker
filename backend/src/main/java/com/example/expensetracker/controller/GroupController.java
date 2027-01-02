package com.example.expensetracker.controller;

import com.example.expensetracker.dto.BalanceResponse;
import com.example.expensetracker.dto.CreateGroupRequest;
import com.example.expensetracker.dto.GroupResponse;
import com.example.expensetracker.dto.JoinGroupRequest;
import com.example.expensetracker.service.GroupService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/groups")
@RequiredArgsConstructor
public class GroupController {

    private final GroupService groupService;

    @PostMapping
    public ResponseEntity<GroupResponse> createGroup(@Valid @RequestBody CreateGroupRequest request) {
        return ResponseEntity.ok(groupService.createGroup(request));
    }

    @PostMapping("/join")
    public ResponseEntity<GroupResponse> joinGroup(@Valid @RequestBody JoinGroupRequest request) {
        return ResponseEntity.ok(groupService.joinGroup(request));
    }

    @GetMapping
    public ResponseEntity<List<GroupResponse>> getMyGroups() {
        return ResponseEntity.ok(groupService.getMyGroups());
    }

    @GetMapping("/{id}")
public ResponseEntity<GroupResponse> getGroup(@PathVariable Long id) {
    return ResponseEntity.ok(groupService.getGroupById(id));
}

@GetMapping("/{id}/members")
public ResponseEntity<List<String>> getMembers(@PathVariable Long id) {
    return ResponseEntity.ok(groupService.getGroupMembers(id));
}

    @GetMapping("/{id}/balances")
    public ResponseEntity<BalanceResponse> getBalances(@PathVariable Long id) {
        return ResponseEntity.ok(groupService.getBalances(id));
    }
}
