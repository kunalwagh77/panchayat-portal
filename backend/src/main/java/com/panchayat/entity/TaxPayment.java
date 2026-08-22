package com.panchayat.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "tax_payments")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TaxPayment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "citizen_id", nullable = false)
    private Citizen citizen;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private TaxType taxType = TaxType.PROPERTY;

    private BigDecimal amount;
    private String financialYear;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private PaymentStatus paymentStatus = PaymentStatus.PENDING;

    private String transactionId;
    private LocalDateTime paymentDate;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    public enum TaxType { PROPERTY, WATER, SANITATION, OTHER }
    public enum PaymentStatus { PENDING, PAID, FAILED }
}
