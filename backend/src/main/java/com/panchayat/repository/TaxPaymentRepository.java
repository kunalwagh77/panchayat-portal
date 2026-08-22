package com.panchayat.repository;

import com.panchayat.entity.TaxPayment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaxPaymentRepository extends JpaRepository<TaxPayment, Long> {
    List<TaxPayment> findByCitizenId(Long citizenId);
}
