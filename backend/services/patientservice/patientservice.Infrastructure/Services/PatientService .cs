using Microsoft.Extensions.Logging;
using patientservice.Application.DTOs;
using patientservice.Application.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Infrastructure.Services
{
    //public class PatientService : IPatientService
    //{
    //    private readonly IPatientRepository _repository;

    //    public PatientService(IPatientRepository repository)
    //    {
    //        _repository = repository;
    //    }

    //    public async Task<List<PatientCustomDto>> GetAllPatientByCustomData(PatientRequest request)
    //    {
    //        return await _repository.GetAllPatientByCustomData(request);
    //    }
    //}


    public class PatientService : IPatientService
    {
        private readonly IPatientRepository _repository;
        private readonly ILogger<PatientService> _logger;

        public PatientService(IPatientRepository repository, ILogger<PatientService> logger)
        {
            _repository = repository;
            _logger = logger;
        }

        public async Task<IReadOnlyList<PatientCustomDto>> GetAllPatients(
            PatientRequest request,
            CancellationToken cancellationToken = default)
        {
            ArgumentNullException.ThrowIfNull(request);  // .NET 6+
            _logger.LogInformation("Fetching patients with request: {@Request}", request);
            var result = await _repository.GetAllPatients(request, cancellationToken);
            _logger.LogInformation("Found {Count} patients", result.Count);
            return result;
        }
    }
}
