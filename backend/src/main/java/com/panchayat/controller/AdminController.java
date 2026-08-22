package com.panchayat.controller;

import com.panchayat.entity.CertificateRequest;
import com.panchayat.entity.Complaint;
import com.panchayat.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final CitizenRepository citizenRepository;
    private final ComplaintRepository complaintRepository;
    private final CertificateRequestRepository certificateRequestRepository;
    private final TaxPaymentRepository taxPaymentRepository;
    private final NoticeRepository noticeRepository;

    // Dashboard summary - counts for cards/charts on Admin Dashboard
    @GetMapping("/dashboard")
    public ResponseEntity<?> dashboardSummary() {
        long totalCitizens = citizenRepository.count();
        long totalComplaints = complaintRepository.count();
        long pendingComplaints = complaintRepository.findByStatus(Complaint.Status.PENDING).size();
        long resolvedComplaints = complaintRepository.findByStatus(Complaint.Status.RESOLVED).size();

        long totalCertRequests = certificateRequestRepository.count();
        long pendingCertRequests = certificateRequestRepository.findByStatus(CertificateRequest.Status.PENDING).size();

        BigDecimal totalTaxCollected = taxPaymentRepository.findAll().stream()
                .filter(t -> t.getPaymentStatus().name().equals("PAID"))
                .map(t -> t.getAmount())
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long totalNotices = noticeRepository.count();

        return ResponseEntity.ok(Map.of(
                "totalCitizens", totalCitizens,
                "totalComplaints", totalComplaints,
                "pendingComplaints", pendingComplaints,
                "resolvedComplaints", resolvedComplaints,
                "totalCertificateRequests", totalCertRequests,
                "pendingCertificateRequests", pendingCertRequests,
                "totalTaxCollected", totalTaxCollected,
                "totalNotices", totalNotices
        ));
    }

    @GetMapping("/citizens")
    public ResponseEntity<?> allCitizens() {
        return ResponseEntity.ok(citizenRepository.findAll());
    }
}
