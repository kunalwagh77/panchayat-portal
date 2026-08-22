package com.panchayat.controller;

import com.panchayat.dto.NoticeRequest;
import com.panchayat.entity.Notice;
import com.panchayat.entity.User;
import com.panchayat.repository.NoticeRepository;
import com.panchayat.repository.UserRepository;
import com.panchayat.security.AppUserPrincipal;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notices")
@RequiredArgsConstructor
public class NoticeController {

    private final NoticeRepository noticeRepository;
    private final UserRepository userRepository;

    // Publicly viewable notice board (no login required)
    @GetMapping("/public/all")
    public ResponseEntity<List<Notice>> publicNotices() {
        return ResponseEntity.ok(noticeRepository.findAllByOrderByCreatedAtDesc());
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','SARPANCH')")
    public ResponseEntity<?> postNotice(@AuthenticationPrincipal AppUserPrincipal principal,
                                         @Valid @RequestBody NoticeRequest request) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Notice notice = Notice.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .postedBy(user)
                .isImportant(request.getIsImportant() != null ? request.getIsImportant() : false)
                .validTill(request.getValidTill())
                .build();
        noticeRepository.save(notice);
        return ResponseEntity.ok(Map.of("message", "Notice posted successfully", "id", notice.getId()));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SARPANCH')")
    public ResponseEntity<?> deleteNotice(@PathVariable Long id) {
        noticeRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Notice deleted"));
    }
}
