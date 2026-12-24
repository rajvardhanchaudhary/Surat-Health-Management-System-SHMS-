using System;
using System.ComponentModel.DataAnnotations;

namespace SuratHealthManagementSystem.DTOs.OPD
{
    public class OPDAssignmentRequestDto
    {
        [Required]
        public int PatientId { get; set; }

        [Required]
        public DateTime AssignmentDate { get; set; }
    }

    public class OPDAssignmentResponseDto
    {
        [Required]
        public int PatientId { get; set; }

        [Required]
        public int DoctorId { get; set; }

        [Required]
        public int RoomNumber { get; set; }

        [Required]
        public DateTime AssignmentDate { get; set; }

        public string DoctorName { get; set; } = string.Empty;

        public string? RoomDescription { get; set; }
    }
}
