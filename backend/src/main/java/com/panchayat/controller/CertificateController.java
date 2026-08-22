package com.panchayat.controller;

import com.panchayat.dto.CertificateRequestDto;
import com.panchayat.entity.CertificateRequest;
import com.panchayat.entity.Citizen;
import com.panchayat.repository.CertificateRequestRepository;
import com.panchayat.repository.CitizenRepository;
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
import java.util.UUID;

@RestController
@RequestMapping("/api/certificates")
@RequiredArgsConstructor
public class CertificateController {

    private final CertificateRequestRepository certificateRequestRepository;
    private final CitizenRepository citizenRepository;

    @PostMapping
    public ResponseEntity<?> requestCertificate(@AuthenticationPrincipal AppUserPrincipal principal,
                                                 @Valid @RequestBody CertificateRequestDto dto) {
        Citizen citizen = citizenRepository.findById(principal.getId())
                .orElseThrow(() -> new RuntimeException("Citizen not found"));

        CertificateRequest req = CertificateRequest.builder()
                .citizen(citizen)
                .certificateType(CertificateRequest.CertificateType.valueOf(dto.getCertificateType()))
                .applicantName(dto.getApplicantName())
                .dateOfEvent(dto.getDateOfEvent())
                .placeOfEvent(dto.getPlaceOfEvent())
                .fatherOrSpouseName(dto.getFatherOrSpouseName())
                .motherName(dto.getMotherName())
                .build();
        certificateRequestRepository.save(req);
        return ResponseEntity.ok(Map.of("message", "Certificate request submitted", "id", req.getId()));
    }

    @GetMapping("/my")
    public ResponseEntity<List<CertificateRequest>> myCertificates(@AuthenticationPrincipal AppUserPrincipal principal) {
        return ResponseEntity.ok(certificateRequestRepository.findByCitizenId(principal.getId()));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','SARPANCH','STAFF')")
    public ResponseEntity<List<CertificateRequest>> allRequests() {
        return ResponseEntity.ok(certificateRequestRepository.findAll());
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','SARPANCH','STAFF')")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status) {
        CertificateRequest req = certificateRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));
        req.setStatus(CertificateRequest.Status.valueOf(status));
        if ("ISSUED".equals(status) && req.getCertificateNumber() == null) {
            req.setCertificateNumber("CERT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }
        req.setUpdatedAt(LocalDateTime.now());
        certificateRequestRepository.save(req);
        return ResponseEntity.ok(Map.of("message", "Status updated", "certificateNumber", req.getCertificateNumber()));
    }
}
