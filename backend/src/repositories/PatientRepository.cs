using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Repositories
{
    public class PatientRepository : IPatientRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly ILogger<PatientRepository> _logger;

        public PatientRepository(ApplicationDbContext context, ILogger<PatientRepository> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<(IReadOnlyList<Patient>, int)> SearchPatientsAsync(string? firstName, string? lastName, DateTime? dateOfBirth, int pageNumber, int pageSize, CancellationToken cancellationToken)
        {
            _logger.LogDebug("Searching patients with filters FirstName:{FirstName}, LastName:{LastName}, DOB:{DateOfBirth}, PageNumber:{PageNumber}, PageSize:{PageSize}", firstName, lastName, dateOfBirth, pageNumber, pageSize);

            IQueryable<Patient> query = _context.Patients.AsNoTracking();

            if (!string.IsNullOrWhiteSpace(firstName))
            {
                var firstNameLower = firstName.ToLowerInvariant();
                query = query.Where(p => p.FirstName.ToLower().Contains(firstNameLower));
            }

            if (!string.IsNullOrWhiteSpace(lastName))
            {
                var lastNameLower = lastName.ToLowerInvariant();
                query = query.Where(p => p.LastName.ToLower().Contains(lastNameLower));
            }

            if (dateOfBirth.HasValue)
            {
                query = query.Where(p => p.DateOfBirth.Date == dateOfBirth.Value.Date);
            }

            var totalCount = await query.CountAsync(cancellationToken);

            var patients = await query
                .OrderBy(p => p.LastName).ThenBy(p => p.FirstName)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync(cancellationToken);

            return (patients, totalCount);
        }

        public async Task<Patient?> GetPatientWithClinicalRecordsAsync(Guid patientId, CancellationToken cancellationToken)
        {
            _logger.LogDebug("Fetching patient details with clinical records for PatientId: {PatientId}", patientId);

            var patient = await _context.Patients
                .AsNoTracking()
                .Include(p => p.ClinicalRecords)
                .FirstOrDefaultAsync(p => p.Id == patientId, cancellationToken);

            return patient;
        }

        public async Task<Patient?> GetByIdAsync(Guid patientId, CancellationToken cancellationToken)
        {
            _logger.LogDebug("Fetching patient with ID {PatientId}", patientId);
            return await _context.Patients
                .AsNoTracking()
                .FirstOrDefaultAsync(p => p.Id == patientId, cancellationToken);
        }

        public async Task UpdateAsync(Patient patient, CancellationToken cancellationToken)
        {
            _logger.LogDebug("Updating patient with ID {PatientId}", patient.Id);
            _context.Patients.Update(patient);
            await _context.SaveChangesAsync(cancellationToken);
        }
    }
}
