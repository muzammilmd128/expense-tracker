package com.example.expensetracker.service;

import com.example.expensetracker.dto.CreateGroupRequest;
import com.example.expensetracker.dto.GroupResponse;
import com.example.expensetracker.dto.JoinGroupRequest;
import com.example.expensetracker.entity.ExpenseGroup;
import com.example.expensetracker.entity.GroupMember;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.repository.GroupMemberRepository;
import com.example.expensetracker.repository.GroupRepository;
import com.example.expensetracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GroupService {

    private final GroupRepository groupRepository;
    private final GroupMemberRepository groupMemberRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Create a new group + automatically add the creator as member
    public GroupResponse createGroup(CreateGroupRequest request) {
        User user = getCurrentUser();

        // Generate a short unique invite code
        String inviteCode = UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        ExpenseGroup group = ExpenseGroup.builder()
                .name(request.getName())
                .description(request.getDescription())
                .inviteCode(inviteCode)
                .createdBy(user)
                .build();

        group = groupRepository.save(group);

        // Add creator as first member
        GroupMember member = GroupMember.builder()
                .group(group)
                .user(user)
                .build();
        groupMemberRepository.save(member);

        return mapToResponse(group, 1);
    }

    // Join an existing group using invite code
    public GroupResponse joinGroup(JoinGroupRequest request) {
        User user = getCurrentUser();

        ExpenseGroup group = groupRepository.findByInviteCode(request.getInviteCode().toUpperCase())
                .orElseThrow(() -> new RuntimeException("Invalid invite code"));

        // Check if already a member
        if (groupMemberRepository.existsByGroupAndUser(group, user)) {
            throw new RuntimeException("You are already a member of this group");
        }

        GroupMember member = GroupMember.builder()
                .group(group)
                .user(user)
                .build();
        groupMemberRepository.save(member);

        int memberCount = groupMemberRepository.findByGroup(group).size();
        return mapToResponse(group, memberCount);
    }

    // Get all groups of the current user
    public List<GroupResponse> getMyGroups() {
        User user = getCurrentUser();
        List<GroupMember> memberships = groupMemberRepository.findByUser(user);

        return memberships.stream()
                .map(m -> {
                    ExpenseGroup g = m.getGroup();
                    int count = groupMemberRepository.findByGroup(g).size();
                    return mapToResponse(g, count);
                })
                .collect(Collectors.toList());
    }

    private GroupResponse mapToResponse(ExpenseGroup group, int memberCount) {
        return GroupResponse.builder()
                .id(group.getId())
                .name(group.getName())
                .description(group.getDescription())
                .inviteCode(group.getInviteCode())
                .createdByName(group.getCreatedBy().getFullName())
                .createdAt(group.getCreatedAt())
                .memberCount(memberCount)
                .build();
    }
}