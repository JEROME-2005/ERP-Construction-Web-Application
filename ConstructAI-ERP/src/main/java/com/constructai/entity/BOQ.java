package com.constructai.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "boq")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@EqualsAndHashCode(callSuper = true)
public class BOQ extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @Column(nullable = false, length = 200)
    private String itemDescription;

    @Column(nullable = false, length = 50)
    private String unit;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal estimatedQuantity;

    @Column(precision = 10, scale = 2)
    private BigDecimal actualQuantity;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal unitRate;

    @Column(precision = 15, scale = 2)
    private BigDecimal estimatedAmount;

    @Column(precision = 15, scale = 2)
    private BigDecimal actualAmount;

    @Column(precision = 5, scale = 2)
    private BigDecimal completionPercentage;
}