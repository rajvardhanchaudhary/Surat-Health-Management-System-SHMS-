using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.DTOs.OPD;
using SuratHealthManagementSystem.Entities;
using SuratHealthManagementSystem.Repositories.Interfaces;
using SuratHealthManagementSystem.Services.Interfaces;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Services
{
    public class OPDAssignmentService : IOPDAssignmentService
    {
        private readonly IOPDRosterRepository _opdRosterRepository;
        private readonly ILogger<OPDAssignmentService> _logger;

        public OPDAssignmentService(IOPDRosterRepository opdRosterRepository, ILogger<OPDAssignmentService> logger)
        {
            _opdRosterRepository = opdRosterRepository;
            _logger = logger;
        }

        public async Task<OPDAssignmentResponseDto?> AssignDoctorAndRoomAsync(OPDAssignmentRequestDto request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("AssignDoctorAndRoomAsync called for PatientId {PatientId} on {Date}", request.PatientId, request.AssignmentDate);

            // Find roster entry for the requested date
            var roster = await _opdRosterRepository.GetRosterByDateAsync(request.AssignmentDate, cancellationToken);

            if (roster == null)
            {
                _logger.LogWarning("No roster found for date {Date}", request.AssignmentDate.ToShortDateString());
                return null;
            }

            // Map roster info to response dto
            var response = new OPDAssignmentResponseDto
            {
                PatientId = request.PatientId,
                AssignmentDate = roster.RosterDate,
                DoctorId = roster.DoctorId,
                RoomNumber = roster.RoomNumber,
                DoctorName = roster.Doctor?.ToString() ?? string.Empty, // Assuming ToString override in User entity for full name
                RoomDescription = roster.RoomDescription
            };

            _logger.LogInformation("Assigned DoctorId {DoctorId} and Room {RoomNumber} to PatientId {PatientId} on {Date}", roster.DoctorId, roster.RoomNumber, request.PatientId, roster.RosterDate);

            return response;
        }
    }
}
