package com.panchayat.controller;

import com.panchayat.dto.ComplaintRequest;
import com.panchayat.entity.Citizen;
import com.panchayat.entity.Complaint;
import com.panchayat.repository.CitizenRepository;
import com.panchayat.repository.ComplaintRepository;
import com.panchayat.security.AppUserPrincipal;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintRepository complaintRepository;
    private final CitizenRepository citizenRepository;

    // Citizen files a new complaint
    @PostMapping
    public ResponseEntity<?> fileComplaint(@AuthenticationPrincipal AppUserPrincipal principal,
                                            @Valid @RequestBody ComplaintRequest request) {
        Citizen citizen = citizenRepository.findById(principal.getId())
                .orElseThrow(() -> new RuntimeException("Citizen not found"));

        Complaint complaint = Complaint.builder()
                .citizen(citizen)
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory() != null ?
                        Complaint.Category.valueOf(request.getCategory()) : Complaint.Category.OTHER)
                .build();
        complaintRepository.save(complaint);
        return ResponseEntity.ok(Map.of("message", "Complaint filed successfully", "id", complaint.getId()));
    }

    // Citizen views own complaints
    @GetMapping("/my")
    public ResponseEntity<List<Complaint>> myComplaints(@AuthenticationPrincipal AppUserPrincipal principal) {
        return ResponseEntity.ok(complaintRepository.findByCitizenId(principal.getId()));
    }

    // Admin/Sarpanch views all complaints
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','SARPANCH','STAFF')")
    public ResponseEntity<List<Complaint>> allComplaints() {
        return ResponseEntity.ok(complaintRepository.findAll());
    }

    // Admin/Sarpanch updates complaint status
    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','SARPANCH','STAFF')")
    public ResponseEntity<?> updateStatus(@PathVariable Long id,
                                           @RequestParam String status,
                                           @RequestParam(required = false) String remarks) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));
        complaint.setStatus(Complaint.Status.valueOf(status));
        if (remarks != null) complaint.setRemarks(remarks);
        complaint.setUpdatedAt(LocalDateTime.now());
        complaintRepository.save(complaint);
        return ResponseEntity.ok(Map.of("message", "Status updated"));
    }
}
