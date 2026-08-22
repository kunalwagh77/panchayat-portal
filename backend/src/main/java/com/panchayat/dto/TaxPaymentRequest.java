package com.panchayat.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

@Data
public class TaxPaymentRequest {
    private String taxType; // PROPERTY, WATER, SANITATION, OTHER
    @NotNull private BigDecimal amount;
    @NotBlank private String financialYear;
}
