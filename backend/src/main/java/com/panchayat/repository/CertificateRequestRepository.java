package com.panchayat.repository;

import com.panchayat.entity.CertificateRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CertificateRequestRepository extends JpaRepository<CertificateRequest, Long> {
    List<CertificateRequest> findByCitizenId(Long citizenId);
    List<CertificateRequest> findByStatus(CertificateRequest.Status status);
}
