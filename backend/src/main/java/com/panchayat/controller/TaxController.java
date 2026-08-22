package com.panchayat.controller;

import com.panchayat.dto.TaxPaymentRequest;
import com.panchayat.entity.Citizen;
import com.panchayat.entity.TaxPayment;
import com.panchayat.repository.CitizenRepository;
import com.panchayat.repository.TaxPaymentRepository;
import com.panchayat.security.AppUserPrincipal;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/tax")
@RequiredArgsConstructor
public class TaxController {

    private final TaxPaymentRepository taxPaymentRepository;
    private final CitizenRepository citizenRepository;

    // Create a tax record to be paid
    @PostMapping
    public ResponseEntity<?> createTaxRecord(@AuthenticationPrincipal AppUserPrincipal principal,
                                              @Valid @RequestBody TaxPaymentRequest request) {
        Citizen citizen = citizenRepository.findById(principal.getId())
                .orElseThrow(() -> new RuntimeException("Citizen not found"));

        TaxPayment tax = TaxPayment.builder()
                .citizen(citizen)
                .taxType(request.getTaxType() != null ?
                        TaxPayment.TaxType.valueOf(request.getTaxType()) : TaxPayment.TaxType.PROPERTY)
                .amount(request.getAmount())
                .financialYear(request.getFinancialYear())
                .build();
        taxPaymentRepository.save(tax);
        return ResponseEntity.ok(Map.of("message", "Tax record created", "id", tax.getId()));
    }

    // Simulate payment (integrate real gateway like Razorpay/PayU here)
    @PostMapping("/{id}/pay")
    public ResponseEntity<?> payTax(@PathVariable Long id) {
        TaxPayment tax = taxPaymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tax record not found"));
        tax.setPaymentStatus(TaxPayment.PaymentStatus.PAID);
        tax.setTransactionId("TXN-" + UUID.randomUUID().toString().substring(0, 10).toUpperCase());
        tax.setPaymentDate(LocalDateTime.now());
        taxPaymentRepository.save(tax);
        return ResponseEntity.ok(Map.of(
                "message", "Payment successful",
                "transactionId", tax.getTransactionId()
        ));
    }

    @GetMapping("/my")
    public ResponseEntity<List<TaxPayment>> myTaxes(@AuthenticationPrincipal AppUserPrincipal principal) {
        return ResponseEntity.ok(taxPaymentRepository.findByCitizenId(principal.getId()));
    }
}
