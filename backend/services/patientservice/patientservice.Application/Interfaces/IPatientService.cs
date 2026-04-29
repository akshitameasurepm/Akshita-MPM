using patientservice.Application.DTOs;

namespace patientservice.Application.Interfaces
{
    public interface IPatientService
    {
        Task<IReadOnlyList<PatientCustomDto>> GetAllPatients(
            PatientRequest request,
            CancellationToken cancellationToken = default);
    }
}
