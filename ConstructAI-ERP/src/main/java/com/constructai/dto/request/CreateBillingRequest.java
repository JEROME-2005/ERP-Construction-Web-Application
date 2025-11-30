package com.constructai.dto.request;

import com.constructai.enums.BillingType;
import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateBillingRequest {

    @NotNull(message = "Project ID is required")
    private Long projectId;

    @NotBlank(message = "Invoice number is required")
    private String invoiceNumber;

    @NotNull(message = "Billing type is required")
    private BillingType billingType;

    @NotNull(message = "Invoice date is required")
    private LocalDate invoiceDate;

    @NotNull
    @DecimalMin(value = "0.0")
    private BigDecimal grossAmount;

    private BigDecimal retentionAmount;

    private BigDecimal tdsAmount;

    private BigDecimal gstAmount;

    private BigDecimal completionPercentage;

    private String remarks;
}