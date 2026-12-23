using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.DTOs.Bills;
using SuratHealthManagementSystem.Services.Interfaces;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Controllers
{
    [ApiController]
    [Route("api/bills")]
    [Authorize(Roles = "User,Admin,Clinician")]
    public class BillingController : ControllerBase
    {
        private readonly IBillingService _billingService;
        private readonly ILogger<BillingController> _logger;

        public BillingController(IBillingService billingService, ILogger<BillingController> logger)
        {
            _billingService = billingService;
            _logger = logger;
        }

        /// <summary>
        /// Get settled and outstanding bills summary for a patient.
        /// </summary>
        /// <param name="patientId">The patient ID</param>
        /// <param name="cancellationToken">Cancellation token</param>
        /// <returns>Billing summary DTO</returns>
        [HttpGet("summary")]
        public async Task<ActionResult<BillSummaryDto>> GetBillsSummary([FromQuery] Guid patientId, CancellationToken cancellationToken)
        {
            _logger.LogInformation("Received request to get billing summary for patient {PatientId}", patientId);

            if (patientId == Guid.Empty)
            {
                _logger.LogWarning("Invalid patientId received in billing summary request");
                return BadRequest("Invalid patientId.");
            }

            try
            {
                var summary = await _billingService.FetchBillsAsync(patientId, cancellationToken);
                return Ok(summary);
            }
            catch (ArgumentException ex)
            {
                _logger.LogWarning(ex, "Patient not found for billing summary: {PatientId}", patientId);
                return NotFound(ex.Message);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unhandled exception while fetching billing summary for patient {PatientId}", patientId);
                return StatusCode(500, "An error occurred while retrieving billing information.");
            }
        }
    }
}
