package com.constructai.dto.response;

import com.constructai.enums.ProjectStatus;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectResponse {
    private Long id;
    private String projectCode;
    private String projectName;
    private String description;
    private String location;
    private BigDecimal budget;
    private BigDecimal actualCost;
    private ProjectStatus status;
    private LocalDate startDate;
    private LocalDate endDate;
    private String projectManagerName;
    private String clientName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}