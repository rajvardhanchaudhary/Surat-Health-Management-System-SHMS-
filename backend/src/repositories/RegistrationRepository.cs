using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.Entities;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Repositories
{
    public class RegistrationRepository : IRegistrationRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly ILogger<RegistrationRepository> _logger;

        public RegistrationRepository(ApplicationDbContext context, ILogger<RegistrationRepository> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<Registration> AddAsync(Registration registration, CancellationToken cancellationToken)
        {
            await using var transaction = await _context.Database.BeginTransactionAsync(cancellationToken);
            try
            {
                _context.Registrations.Add(registration);
                await _context.SaveChangesAsync(cancellationToken);

                await transaction.CommitAsync(cancellationToken);
                _logger.LogInformation("New registration added with ID: {RegistrationId}", registration.RegistrationId);
                return registration;
            }
            catch (System.Exception ex)
            {
                await transaction.RollbackAsync(cancellationToken);
                _logger.LogError(ex, "Failed to add registration with PatientId: {PatientId}, RegistrationType: {RegistrationType}", registration.PatientId, registration.RegistrationType);
                throw;
            }
        }
    }
}
