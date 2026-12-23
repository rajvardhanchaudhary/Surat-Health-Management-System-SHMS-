using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Surat.HealthManagementSystem.DTOs;
using Surat.HealthManagementSystem.Services.Interfaces;
using System.Threading;
using System.Threading.Tasks;

namespace Surat.HealthManagementSystem.Controllers
{
    [ApiController]
    [Route("api/registrations/emergency")]
    [Authorize(Roles = "Admin,EmergencyStaff")]
    public class EmergencyRegistrationController : ControllerBase
    {
        private readonly IEmergencyRegistrationService _emergencyRegistrationService;
        private readonly ILogger<EmergencyRegistrationController> _logger;

        public EmergencyRegistrationController(IEmergencyRegistrationService emergencyRegistrationService, ILogger<EmergencyRegistrationController> logger)
        {
            _emergencyRegistrationService = emergencyRegistrationService;
            _logger = logger;
        }

        [HttpPost]
        [Authorize(Roles = "Admin,EmergencyStaff")]
        public async Task<ActionResult<EmergencyRegistrationResponseDto>> RegisterEmergencyPatientAsync([FromBody] EmergencyRegistrationRequestDto request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Processing emergency patient registration for patient SSN: {SSN}", request.Ssn);

            if (!ModelState.IsValid)
            {
                _logger.LogWarning("Invalid model state for emergency registration");
                return BadRequest(ModelState);
            }

            try
            {
                EmergencyRegistrationResponseDto response = await _emergencyRegistrationService.ProcessAsync(request, cancellationToken);
                _logger.LogInformation("Successfully registered emergency patient with registration ID: {RegistrationId}", response.RegistrationId);
                return Ok(response);
            }
            catch (System.Exception ex)
            {
                _logger.LogError(ex, "Error occurred while registering emergency patient");
                return StatusCode(500, "An error occurred while processing the registration.");
            }
        }
    }
}
