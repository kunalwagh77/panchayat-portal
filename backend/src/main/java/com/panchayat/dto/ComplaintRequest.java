package com.panchayat.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;

@Data
public class ComplaintRequest {
    @NotBlank private String title;
    @NotBlank private String description;
    private String category; // WATER, ROAD, ELECTRICITY, SANITATION, STREETLIGHT, OTHER
}
