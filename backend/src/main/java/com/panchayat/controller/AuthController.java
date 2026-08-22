package com.panchayat.controller;

import com.panchayat.dto.*;
import com.panchayat.entity.Citizen;
import com.panchayat.entity.User;
import com.panchayat.repository.CitizenRepository;
import com.panchayat.repository.UserRepository;
import com.panchayat.security.AppUserPrincipal;
import com.panchayat.security.JwtUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final CitizenRepository citizenRepository;

    // ---------- Common login for Sarpanch / Admin / Staff / Citizen ----------
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        AppUserPrincipal principal = (AppUserPrincipal)
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
                ).getPrincipal();

        String token = jwtUtil.generateToken(principal, principal.getRole(), principal.getId());
        return ResponseEntity.ok(new AuthResponse(token, principal.getUsername(), principal.getRole(), principal.getId()));
    }

    // ---------- Sarpanch / Admin / Staff registration ----------
    @PostMapping("/register/staff")
    public ResponseEntity<?> registerStaff(@Valid @RequestBody SarpanchRegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Username already taken"));
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email already registered"));
        }
        User user = User.builder()
                .fullName(request.getFullName())
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .villageName(request.getVillageName())
                .role(request.getRole() != null ? User.Role.valueOf(request.getRole()) : User.Role.STAFF)
                .build();
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Registered successfully"));
    }

    // ---------- Citizen registration ----------
    @PostMapping("/register/citizen")
    public ResponseEntity<?> registerCitizen(@Valid @RequestBody CitizenRegisterRequest request) {
        if (citizenRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Username already taken"));
        }
        if (citizenRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email already registered"));
        }
        Citizen citizen = Citizen.builder()
                .fullName(request.getFullName())
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .address(request.getAddress())
                .aadharNumber(request.getAadharNumber())
                .villageName(request.getVillageName())
                .build();
        citizenRepository.save(citizen);
        return ResponseEntity.ok(Map.of("message", "Citizen registered successfully"));
    }
}
