using SuratHealthManagementSystem.DTOs.OPD;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Services.Interfaces
{
    public interface IOPDAssignmentService
    {
        Task<OPDAssignmentResponseDto?> AssignDoctorAndRoomAsync(OPDAssignmentRequestDto request, CancellationToken cancellationToken);
    }
}
