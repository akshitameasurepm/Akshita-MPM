using patientservice.Application.DTOs;

namespace patientservice.Application.Interfaces
{
    public interface IPatientRepository
    {
        Task<IReadOnlyList<PatientCustomDto>> GetAllPatients(
            PatientRequest request,
            CancellationToken cancellationToken = default);
    }
}
