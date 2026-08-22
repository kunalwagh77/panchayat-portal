package com.panchayat.controller;

import com.itextpdf.kernel.colors.DeviceRgb;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.*;
import com.itextpdf.layout.properties.TextAlignment;
import com.panchayat.entity.CertificateRequest;
import com.panchayat.entity.Complaint;
import com.panchayat.repository.CertificateRequestRepository;
import com.panchayat.repository.ComplaintRepository;
import com.panchayat.repository.TaxPaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class PdfReportController {

    private final ComplaintRepository complaintRepository;
    private final CertificateRequestRepository certificateRequestRepository;
    private final TaxPaymentRepository taxPaymentRepository;

    // Generates a full activity report PDF (Admin/Sarpanch only)
    @GetMapping("/summary")
    @PreAuthorize("hasAnyRole('ADMIN','SARPANCH')")
    public ResponseEntity<byte[]> generateSummaryReport() throws Exception {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(baos);
        PdfDocument pdfDoc = new PdfDocument(writer);
        Document document = new Document(pdfDoc);

        Paragraph title = new Paragraph("Smart e-Gram Panchayat Portal - Activity Report")
                .setFontSize(18).setBold().setTextAlignment(TextAlignment.CENTER)
                .setFontColor(new DeviceRgb(21, 101, 52));
        document.add(title);
        document.add(new Paragraph("Generated on: " +
                java.time.LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm")))
                .setTextAlignment(TextAlignment.CENTER).setFontSize(10));
        document.add(new Paragraph("\n"));

        // Complaints Table
        document.add(new Paragraph("Complaints Overview").setFontSize(14).setBold());
        Table complaintTable = new Table(4).useAllAvailableWidth();
        complaintTable.addHeaderCell("ID");
        complaintTable.addHeaderCell("Title");
        complaintTable.addHeaderCell("Category");
        complaintTable.addHeaderCell("Status");
        for (Complaint c : complaintRepository.findAll()) {
            complaintTable.addCell(String.valueOf(c.getId()));
            complaintTable.addCell(c.getTitle());
            complaintTable.addCell(c.getCategory().name());
            complaintTable.addCell(c.getStatus().name());
        }
        document.add(complaintTable);
        document.add(new Paragraph("\n"));

        // Certificate Requests Table
        document.add(new Paragraph("Certificate Requests Overview").setFontSize(14).setBold());
        Table certTable = new Table(4).useAllAvailableWidth();
        certTable.addHeaderCell("ID");
        certTable.addHeaderCell("Applicant");
        certTable.addHeaderCell("Type");
        certTable.addHeaderCell("Status");
        for (CertificateRequest cr : certificateRequestRepository.findAll()) {
            certTable.addCell(String.valueOf(cr.getId()));
            certTable.addCell(cr.getApplicantName());
            certTable.addCell(cr.getCertificateType().name());
            certTable.addCell(cr.getStatus().name());
        }
        document.add(certTable);
        document.add(new Paragraph("\n"));

        // Tax Collection Table
        document.add(new Paragraph("Tax Collection Overview").setFontSize(14).setBold());
        Table taxTable = new Table(4).useAllAvailableWidth();
        taxTable.addHeaderCell("ID");
        taxTable.addHeaderCell("Amount");
        taxTable.addHeaderCell("Financial Year");
        taxTable.addHeaderCell("Status");
        taxPaymentRepository.findAll().forEach(t -> {
            taxTable.addCell(String.valueOf(t.getId()));
            taxTable.addCell(t.getAmount().toString());
            taxTable.addCell(t.getFinancialYear());
            taxTable.addCell(t.getPaymentStatus().name());
        });
        document.add(taxTable);

        document.close();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDispositionFormData("attachment", "panchayat_summary_report.pdf");

        return ResponseEntity.ok().headers(headers).body(baos.toByteArray());
    }
}
