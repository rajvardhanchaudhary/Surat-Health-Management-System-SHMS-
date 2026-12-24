using SuratHealthManagementSystem.Entities;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Repositories.Interfaces
{
    public interface IOPDRosterRepository
    {
        Task<OPDRoster?> GetRosterByDateAndDoctorAsync(DateTime date, int doctorId, CancellationToken cancellationToken);
        Task<OPDRoster?> GetRosterByDateAsync(DateTime date, CancellationToken cancellationToken);
    }
}
