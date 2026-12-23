using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.Data;
using SuratHealthManagementSystem.Entities;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Repositories
{
    public partial class RegistrationRepository : IRegistrationRepository
    {
        private readonly AppDbContext _context;
        private readonly ILogger<RegistrationRepository> _logger;

        public RegistrationRepository(AppDbContext context, ILogger<RegistrationRepository> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<Registration?> GetWithPaymentsAndPatientAsync(Guid registrationId, CancellationToken cancellationToken)
        {
            _logger.LogDebug("Fetching registration with payments and patient for Id: {RegistrationId}", registrationId);

            return await _context.Registrations
                .Include(r => r.Payments)
                .Include(r => r.Patient) // Include Patient as per method name contract to avoid null ref
                .AsNoTracking()
                .FirstOrDefaultAsync(r => r.Id == registrationId, cancellationToken);
        }

        // Existing methods omitted
    }
}
