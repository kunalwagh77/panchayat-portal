package com.panchayat.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

@Data
public class NoticeRequest {
    @NotBlank private String title;
    @NotBlank private String description;
    private Boolean isImportant;
    private LocalDate validTill;
}
