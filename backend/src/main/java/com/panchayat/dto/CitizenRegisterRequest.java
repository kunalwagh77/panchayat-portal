package com.panchayat.dto;

import lombok.Data;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Data
public class CitizenRegisterRequest {
    @NotBlank private String fullName;
    @NotBlank private String username;
    @Email @NotBlank private String email;
    @NotBlank private String password;
    @NotBlank private String phone;
    private String address;
    private String aadharNumber;
    private String villageName;
}
