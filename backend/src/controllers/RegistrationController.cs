using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.DTOs.Registrations;
using SuratHealthManagementSystem.Services.Registrations;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Controllers
{
    [ApiController]
    [Route("api/registrations")]
    [Authorize(Roles = "User,Admin")]
    public class RegistrationController : ControllerBase
    {
        private readonly IRegistrationService _registrationService;
        private readonly ILogger<RegistrationController> _logger;

        public RegistrationController(IRegistrationService registrationService, ILogger<RegistrationController> logger)
        {
            _registrationService = registrationService;
            _logger = logger;
        }

        [HttpPost("pre")]
        [Authorize(Roles = "User,Admin")]
        public async Task<ActionResult<RegistrationResponseDto>> PreRegistrationAsync([FromBody]PreRegistrationRequestDto request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Starting pre-registration for patient: {PatientName}", request.FullName);
            var response = await _registrationService.CreateAsync(request, RegistrationType.PreRegistration, cancellationToken);
            _logger.LogInformation("Completed pre-registration for patient: {PatientName} with RegistrationId: {RegistrationId}", request.FullName, response.RegistrationId);
            return Ok(response);
        }

        [HttpPost("walkin")]
        [Authorize(Roles = "User,Admin")]
        public async Task<ActionResult<RegistrationResponseDto>> WalkInRegistrationAsync([FromBody]WalkInRegistrationRequestDto request, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Starting walk-in registration for patient: {PatientName}", request.FullName);
            var response = await _registrationService.CreateAsync(request, RegistrationType.WalkIn, cancellationToken);
            _logger.LogInformation("Completed walk-in registration for patient: {PatientName} with RegistrationId: {RegistrationId}", request.FullName, response.RegistrationId);
            return Ok(response);
        }
    }
}
