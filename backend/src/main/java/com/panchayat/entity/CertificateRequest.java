package com.panchayat.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "certificate_requests")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CertificateRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "citizen_id", nullable = false)
    private Citizen citizen;

    @Enumerated(EnumType.STRING)
    private CertificateType certificateType; // BIRTH, DEATH

    private String applicantName;
    private LocalDate dateOfEvent;
    private String placeOfEvent;
    private String fatherOrSpouseName;
    private String motherName;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private Status status = Status.PENDING;

    private String certificateNumber;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    public enum CertificateType { BIRTH, DEATH }
    public enum Status { PENDING, APPROVED, REJECTED, ISSUED }
}
