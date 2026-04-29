using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using patientservice.Application.DTOs;
using patientservice.Application.Interfaces;

namespace patientservice.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Produces("application/json")]
    public class PatientController : ControllerBase  
    {
        private readonly IPatientService _service;
        private readonly ILogger<PatientController> _logger;

        public PatientController(IPatientService service, ILogger<PatientController> logger)
        {
            _service = service;
            _logger = logger;
        }

        [HttpPost("GetAllPatients")] 
        [ProducesResponseType(typeof(IReadOnlyList<PatientCustomDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public async Task<ActionResult<IReadOnlyList<PatientCustomDto>>> GetAllPatients(
            [FromBody] PatientRequest request,
            CancellationToken cancellationToken = default)
        {
            _logger.LogInformation("Searching patients with criteria: {@Request}", request);
            var result = await _service.GetAllPatients(request, cancellationToken);
            return Ok(result);
        }
    }
}
