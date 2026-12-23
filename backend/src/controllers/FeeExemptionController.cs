using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.DTOs.Fees;
using SuratHealthManagementSystem.Services.Interfaces;
using System;
using System.ComponentModel.DataAnnotations;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Controllers
{
    [ApiController]
    [Route("api/fees")]
    [Authorize(Roles = "User,Admin,Clinician")]
    public class FeeExemptionController : ControllerBase
    {
        private readonly IFeeExemptionService _feeExemptionService;
        private readonly ILogger<FeeExemptionController> _logger;

        public FeeExemptionController(IFeeExemptionService feeExemptionService, ILogger<FeeExemptionController> logger)
        {
            _feeExemptionService = feeExemptionService ?? throw new ArgumentNullException(nameof(feeExemptionService));
            _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        }

        public class ExemptionStatusRequest
        {
            [Required]
            public Guid PatientId { get; set; }

            [Required]
            [Range(0, double.MaxValue, ErrorMessage = "BaseFee must be non-negative.")]
            public decimal BaseFee { get; set; }
        }

        [HttpGet("exemption-status")]
        public async Task<ActionResult<FeeExemptionResponseDto>> GetExemptionStatusAsync([FromQuery] ExemptionStatusRequest request, CancellationToken cancellationToken)
        {
            if (!ModelState.IsValid)
            {
                _logger.LogWarning("Invalid request model received for fee exemption check.");
                return BadRequest(ModelState);
            }

            try
            {
                var result = await _feeExemptionService.EvaluateAsync(request.PatientId, request.BaseFee, cancellationToken).ConfigureAwait(false);
                return Ok(result);
            }
            catch (KeyNotFoundException ex)
            {
                _logger.LogWarning(ex, "Patient not found for fee exemption check.");
                return NotFound(ex.Message);
            }
            catch (ArgumentException ex)
            {
                _logger.LogWarning(ex, "Invalid argument provided to fee exemption check.");
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error during fee exemption check.");
                return StatusCode(500, "Internal server error");
            }
        }
    }
}
