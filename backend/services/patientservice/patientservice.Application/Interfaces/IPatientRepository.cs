using patientservice.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Application.Interfaces
{
    public interface IPatientRepository
    {
        Task<IReadOnlyList<PatientCustomDto>> GetAllPatients(
            PatientRequest request,
            CancellationToken cancellationToken = default);
    }
}
