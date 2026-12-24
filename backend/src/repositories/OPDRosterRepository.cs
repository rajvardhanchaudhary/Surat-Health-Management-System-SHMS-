using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.Data;
using SuratHealthManagementSystem.Entities;
using SuratHealthManagementSystem.Repositories.Interfaces;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Repositories
{
    public class OPDRosterRepository : IOPDRosterRepository
    {
        private readonly AppDbContext _context;
        private readonly ILogger<OPDRosterRepository> _logger;

        public OPDRosterRepository(AppDbContext context, ILogger<OPDRosterRepository> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<OPDRoster?> GetRosterByDateAndDoctorAsync(DateTime date, int doctorId, CancellationToken cancellationToken)
        {
            _logger.LogDebug("Fetching roster for date {Date} and doctor {DoctorId}", date.ToShortDateString(), doctorId);
            return await _context.OPDRosters
                .AsNoTracking()
                .FirstOrDefaultAsync(r => r.RosterDate.Date == date.Date && r.DoctorId == doctorId, cancellationToken);
        }

        public async Task<OPDRoster?> GetRosterByDateAsync(DateTime date, CancellationToken cancellationToken)
        {
            _logger.LogDebug("Fetching roster for date {Date}", date.ToShortDateString());
            return await _context.OPDRosters
                .AsNoTracking()
                .FirstOrDefaultAsync(r => r.RosterDate.Date == date.Date, cancellationToken);
        }
    }
}
