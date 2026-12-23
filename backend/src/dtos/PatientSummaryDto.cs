using System;

namespace SuratHealthManagementSystem.DTOs.PatientSearch
{
    public class PatientSummaryDto
    {
        public Guid Id { get; set; }

        public string FirstName { get; set; } = null!;

        public string? MiddleName { get; set; }

        public string LastName { get; set; } = null!;

        public DateTime DateOfBirth { get; set; }

        public string? Gender { get; set; }

        // Removed NationalId for security reasons
    }
}
