using SuratHealthManagementSystem.Entities;
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Repositories
{
    public interface IPatientRepository
    {
        // Unified interface with mandatory pagination
        Task<(IReadOnlyList<Patient>, int)> SearchPatientsAsync(string? firstName, string? lastName, DateTime? dateOfBirth, int pageNumber, int pageSize, CancellationToken cancellationToken);

        Task<Patient?> GetPatientWithClinicalRecordsAsync(Guid patientId, CancellationToken cancellationToken);

        Task<Patient?> GetByIdAsync(Guid patientId, CancellationToken cancellationToken);

        Task UpdateAsync(Patient patient, CancellationToken cancellationToken);
    }
}
