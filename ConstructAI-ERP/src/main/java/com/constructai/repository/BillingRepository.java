package com.constructai.repository;

import com.constructai.entity.Billing;
import com.constructai.enums.BillingType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BillingRepository extends JpaRepository<Billing, Long> {
    Optional<Billing> findByInvoiceNumber(String invoiceNumber);
    List<Billing> findByProjectId(Long projectId);
    List<Billing> findByBillingType(BillingType billingType);
    List<Billing> findByPaidFalse();
}