package com.constructai.entity;

import com.constructai.enums.ProjectStatus;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "projects")
@Data                           // ← Generates getters, setters, toString, equals, hashCode
@NoArgsConstructor              // ← Generates no-args constructor
@AllArgsConstructor             // ← Generates all-args constructor
@Builder                        // ← Generates builder pattern
@EqualsAndHashCode(callSuper = true)
public class Project extends BaseEntity {

    @Column(nullable = false, unique = true, length = 50)
    private String projectCode;

    @Column(nullable = false, length = 200)
    private String projectName;

    @Column(length = 500)
    private String description;

    @Column(nullable = false)
    private String location;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal budget;

    @Builder.Default
    @Column(precision = 15, scale = 2)
    private BigDecimal actualCost = BigDecimal.ZERO;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ProjectStatus status;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_manager_id")
    private User projectManager;

    @Column(length = 100)
    private String clientName;

    @Column(length = 100)
    private String clientEmail;

    @Column(length = 20)
    private String clientPhone;
}