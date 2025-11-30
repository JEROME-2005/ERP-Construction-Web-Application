package com.constructai.entity;

import com.constructai.enums.BillingType;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "billing")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@EqualsAndHashCode(callSuper = true)
public class Billing extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @Column(nullable = false, unique = true, length = 50)
    private String invoiceNumber;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BillingType billingType;

    @Column(nullable = false)
    private LocalDate invoiceDate;

    @Column(precision = 15, scale = 2)
    private BigDecimal grossAmount;

    @Column(precision = 15, scale = 2)
    private BigDecimal retentionAmount;

    @Column(precision = 15, scale = 2)
    private BigDecimal tdsAmount;

    @Column(precision = 15, scale = 2)
    private BigDecimal gstAmount;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal netAmount;

    @Column(precision = 5, scale = 2)
    private BigDecimal completionPercentage;

    @Column(length = 500)
    private String remarks;

    @Builder.Default  // FIX: Added @Builder.Default annotation
    private Boolean paid = false;

    @Column(name = "payment_date")
    private LocalDate paymentDate;
}