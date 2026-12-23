using System;

namespace SuratHealthManagementSystem.DTOs.Registrations
{
    public class RegistrationResponseDto
    {
        // Internal IDs replaced with safe external strings
        public string RegistrationExternalId { get; set; } = null!; // e.g. GUID string
        public string PatientExternalId { get; set; } = null!; // e.g. GUID string
        public DateTime RegisteredAt { get; set; }
        public string RegistrationType { get; set; } = null!;
    }
}
