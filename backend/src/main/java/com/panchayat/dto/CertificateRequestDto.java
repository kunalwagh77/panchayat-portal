package com.panchayat.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Data
public class CertificateRequestDto {
    @NotBlank private String certificateType; // BIRTH / DEATH
    @NotBlank private String applicantName;
    @NotNull private LocalDate dateOfEvent;
    private String placeOfEvent;
    private String fatherOrSpouseName;
    private String motherName;
}
