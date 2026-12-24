using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.DTOs.OPD;
using SuratHealthManagementSystem.Services.Interfaces;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Controllers
{
    [ApiController]
    [Route("api/opd/assign")]
    [Authorize(Roles = "User,Admin,Clinician,DeskOperator")]
    public class OPDAssignmentController : ControllerBase
    {
        private readonly IOPDAssignmentService _opdAssignmentService;
        private readonly ILogger<OPDAssignmentController> _logger;

        public OPDAssignmentController(IOPDAssignmentService opdAssignmentService, ILogger<OPDAssignmentController> logger)
        {
            _opdAssignmentService = opdAssignmentService;
            _logger = logger;
        }

        [HttpPost]
        public async Task<ActionResult<OPDAssignmentResponseDto>> AssignDoctorAndRoomAsync(
            [FromBody] OPDAssignmentRequestDto request,
            CancellationToken cancellationToken)
        {
            _logger.LogInformation("Assigning doctor and room for patient {PatientId} on {Date}", request.PatientId, request.AssignmentDate);

            if (!ModelState.IsValid)
            {
                _logger.LogWarning("Invalid request model state for patient {PatientId}", request.PatientId);
                return BadRequest(ModelState);
            }

            try
            {
                var result = await _opdAssignmentService.AssignDoctorAndRoomAsync(request, cancellationToken);
                if (result == null)
                {
                    _logger.LogWarning("No roster found for date {Date} to assign doctor and room", request.AssignmentDate);
                    return NotFound("No roster available for the given date.");
                }

                return Ok(result);
            }
            catch (System.Exception ex)
            {
                _logger.LogError(ex, "Error while assigning doctor and room for patient {PatientId}", request.PatientId);
                return StatusCode(500, "An error occurred while processing your request.");
            }
        }
    }
}
