using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using SuratHealthManagementSystem.DTOs;
using SuratHealthManagementSystem.Services.Interfaces;
using System.Threading;
using System.Threading.Tasks;

namespace SuratHealthManagementSystem.Controllers
{
    [ApiController]
    [Route("api/clinical-data/viewer")]
    [Authorize(Roles = "User,Admin,Clinician")]
    public class ClinicalDataViewerController : ControllerBase
    {
        private readonly IClinicalDataViewerService _clinicalDataViewerService;
        private readonly ILogger<ClinicalDataViewerController> _logger;

        public ClinicalDataViewerController(IClinicalDataViewerService clinicalDataViewerService, ILogger<ClinicalDataViewerController> logger)
        {
            _clinicalDataViewerService = clinicalDataViewerService;
            _logger = logger;
        }

        [HttpPost("get-latest")]
        [ProducesResponseType(typeof(ClinicalDataViewerResponseDto), 200)]
        [ProducesResponseType(404)]
        [ProducesResponseType(400)]
        public async Task<ActionResult<ClinicalDataViewerResponseDto>> GetLatestClinicalDataAsync([FromBody] ClinicalDataViewerRequestDto requestDto, CancellationToken cancellationToken)
        {
            if (!ModelState.IsValid)
            {
                _logger.LogWarning("Invalid request model for GetLatestClinicalDataAsync");
                return BadRequest(ModelState);
            }

            var clinicalData = await _clinicalDataViewerService.GetClinicalDataAsync(requestDto, cancellationToken);

            if (clinicalData == null)
            {
                _logger.LogInformation("Clinical data not found for patient {PatientId}", requestDto.PatientId);
                return NotFound("Clinical data not found.");
            }

            return Ok(clinicalData);
        }
    }
}
