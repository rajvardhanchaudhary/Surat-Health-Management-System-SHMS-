using System;
using System.ComponentModel.DataAnnotations;

namespace SuratHealthManagementSystem.DTOs.Fees
{
    public class FeeExemptionResponseDto
    {
        [Required]
        public bool IsExempt { get; set; }

        [Required]
        public decimal OriginalFee { get; set; }

        [Required]
        public decimal ExemptionValue { get; set; }

        [Required]
        public decimal FinalFee { get; set; }

        public string? ExemptionName { get; set; }

        public string? ExemptionDescription { get; set; }
    }
}
