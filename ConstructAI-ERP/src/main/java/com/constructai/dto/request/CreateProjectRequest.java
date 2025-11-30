package com.constructai.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateProjectRequest {

    @NotBlank(message = "Project code is required")
    @Size(max = 50)
    private String projectCode;

    @NotBlank(message = "Project name is required")
    @Size(max = 200)
    private String projectName;

    private String description;

    @NotBlank(message = "Location is required")
    private String location;

    @NotNull(message = "Budget is required")
    @DecimalMin(value = "0.0", message = "Budget must be positive")
    private BigDecimal budget;

    private LocalDate startDate;

    private LocalDate endDate;

    private Long projectManagerId;

    @Size(max = 100)
    private String clientName;

    @Email
    private String clientEmail;

    private String clientPhone;
}