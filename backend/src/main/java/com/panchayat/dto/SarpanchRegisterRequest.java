package com.panchayat.dto;

import lombok.Data;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Data
public class SarpanchRegisterRequest {
    @NotBlank private String fullName;
    @NotBlank private String username;
    @Email @NotBlank private String email;
    @NotBlank private String password;
    private String phone;
    private String villageName;
    private String role; // SARPANCH / ADMIN / STAFF
}
