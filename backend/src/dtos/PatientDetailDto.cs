using System;
using System.Collections.Generic;

namespace SuratHealthManagementSystem.DTOs.PatientSearch
{
    public class PatientDetailDto
    {
        public Guid Id { get; set; }

        public string FirstName { get; set; } = null!;

        public string? MiddleName { get; set; }

        public string LastName { get; set; } = null!;

        public DateTime DateOfBirth { get; set; }

        public string? Gender { get; set; }

        // Removed PhoneNumber, Email, Address, NationalId for security - ensure endpoint authorization

        public ICollection<RecordDto> Records { get; set; } = new List<RecordDto>();
    }

    public class RecordDto
    {
        public Guid Id { get; set; }

        public DateTime VisitDate { get; set; }

        public string? Diagnosis { get; set; }

        public string? Treatment { get; set; }

        public string? Notes { get; set; }
    }
}
