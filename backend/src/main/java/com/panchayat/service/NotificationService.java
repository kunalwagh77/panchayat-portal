package com.panchayat.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class NotificationService {

    private final JavaMailSender mailSender;

    @Value("${sms.provider.api-key}")
    private String smsApiKey;

    /**
     * Sends an email notification (e.g. complaint status update, certificate issued).
     */
    public void sendEmail(String to, String subject, String body) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            mailSender.send(message);
            log.info("Email sent to {}", to);
        } catch (Exception e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage());
        }
    }

    /**
     * Sends an SMS notification.
     * Plug in your SMS provider (Twilio, MSG91, TextLocal, etc.) here using smsApiKey.
     * This is a stub that logs the message - replace with actual HTTP call to your provider.
     */
    public void sendSms(String phoneNumber, String message) {
        try {
            // Example (MSG91 / Twilio style pseudo-call):
            // restTemplate.postForEntity(smsProviderUrl, requestPayload, String.class);
            log.info("[SMS -> {}]: {}", phoneNumber, message);
        } catch (Exception e) {
            log.error("Failed to send SMS to {}: {}", phoneNumber, e.getMessage());
        }
    }
}
