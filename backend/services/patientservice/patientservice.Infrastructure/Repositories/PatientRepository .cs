using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using patientservice.Application.DTOs;
using patientservice.Application.Interfaces;
using patientservice.Domain.Entities;
using patientservice.Infrastructure.Persistence;
using System.Data;
using System.Text;

namespace patientservice.Infrastructure.Repositories
{
    public class PatientRepository : IPatientRepository
    {
        private readonly string? _connectionString;
        private readonly ILogger<PatientRepository> _logger;
        private readonly PatientDbContext patientDbContext;

        public PatientRepository(IConfiguration configuration, ILogger<PatientRepository> logger, PatientDbContext PatientDbContext)
        {
            _connectionString = configuration.GetConnectionString("MPM");
            _logger = logger;
            patientDbContext = PatientDbContext;
        }

        public async Task<IReadOnlyList<PatientCustomDto>> GetAllPatients(
            PatientRequest request,
            CancellationToken cancellationToken = default)
        {
            var patients = new List<PatientCustomDto>();

            await using var connection = new SqlConnection(_connectionString);
            await using var command = new SqlCommand("GetAllClientGridData_v1", connection)
            {
                CommandType = CommandType.StoredProcedure,
                CommandTimeout = 30
            };

            // Explicit types — avoids implicit conversions and bad query plans
            command.Parameters.Add("@SiteId", SqlDbType.Int).Value = request.SiteId;
            command.Parameters.Add("@NonBillable", SqlDbType.Bit).Value = request.IsInternalClient;
            command.Parameters.Add("@StatusId", SqlDbType.Int).Value = request.StatusId;
            command.Parameters.Add("@ZoneIds", SqlDbType.NVarChar, 4000).Value = request.ZoneIds ?? (object)DBNull.Value;
            command.Parameters.Add("@EmployeeId", SqlDbType.Int).Value = request.EmployeeId;
            command.Parameters.Add("@TeamOnly", SqlDbType.Bit).Value = request.TeamOnly;
            command.Parameters.Add("@PageSize", SqlDbType.Int).Value = request.PageSize;
            command.Parameters.Add("@PageNumber", SqlDbType.Int).Value = request.PageNumber;
            await connection.OpenAsync(cancellationToken);

            _logger.LogInformation("Executing GetAllClientGridData for SiteId: {SiteId}", request.SiteId);

            await using var reader = await command.ExecuteReaderAsync(cancellationToken);

            while (await reader.ReadAsync(cancellationToken))
            {
                patients.Add(MapToEntity(reader));
            }

            return patients;
        }



        public async Task<PatientDto> CreatePatient(PatientDto patientDto, CancellationToken cancellationToken = default)
        {
            var patient = new Patient
            {
                PatientId = patientDto.PatientId,
                FirstName = patientDto.FirstName,
                MiddleName = patientDto.MiddleName,
                LastName = patientDto.LastName,
                Email = patientDto.Email,
                SiteId = patientDto.SiteId,
                IsActive = patientDto.IsActive,
                DOB = patientDto.DOB,
                CreatedBy = patientDto.CreatedBy ?? 9999,
                Prefix = patientDto.Prefix,
                Suffix = patientDto.Suffix,
                EnableClientSMS = patientDto.EnableClientSMS,
                IsInternalClient = patientDto.IsInternalClient,
                Gender = patientDto.Gender,
                ExternalSoftwareId = patientDto.ExternalSoftwareId,
                AdditionalEmail= patientDto.AdditionalEmail,
                StatusId = patientDto.StatusId,
                AdditionalNotes = patientDto.AdditionalNotes,
                IsSoapNoteDownload = patientDto.IsSoapNoteDownload,
            };

            if (patient.PatientId > 0)
            {
                await Task.Run(() =>
                {
                    using (SqlConnection sqlConn = new SqlConnection(_connectionString))
                    {
                        using (SqlCommand sqlCmd = new SqlCommand("USP_CheckEmailAddressWithLogin", sqlConn))
                        {
                            sqlConn.Open();
                            sqlCmd.CommandType = CommandType.StoredProcedure;
                            sqlCmd.Parameters.AddWithValue("@Email", patientDto.Email);
                            sqlCmd.Parameters.AddWithValue("@SiteId", patientDto.SiteId);
                            sqlCmd.Parameters.AddWithValue("@PatientId", patient.PatientId);
                            sqlCmd.ExecuteNonQuery();
                        }
                    }

                });

                patientDbContext.Entry(patient).State = EntityState.Modified;
                patientDbContext.Update(patient);

                //if (patient.PatientGuarantor != null && patient.PatientGuarantor.GuarantorId > 0)
                //{
                //    patientDbContext.Entry(patient.PatientGuarantor).State = EntityState.Modified;
                //    patientDbContext.Update(patient.PatientGuarantor);
                //}
                //else if (!string.IsNullOrEmpty(patient.PatientGuarantor.FirstName) ||
                //        !string.IsNullOrEmpty(patient.PatientGuarantor.LastName) ||
                //        !string.IsNullOrEmpty(patient.PatientGuarantor.Email) ||
                //        patient.PatientGuarantor.DOB != null)
                //{
                //    patientDbContext.Entry(patient.PatientGuarantor).State = EntityState.Added;
                //    await patientDbContext.Guarantors.AddAsync(patient.PatientGuarantor);
                //}
                await patientDbContext.SaveChangesAsync();
                await Task.Run(() =>
                {
                    using (SqlConnection sqlConn = new SqlConnection(_connectionString))
                    {
                        using (SqlCommand sqlCmd = new SqlCommand("USP_UpdateProfileName", sqlConn))
                        {
                            sqlConn.Open();
                            sqlCmd.CommandType = CommandType.StoredProcedure;
                            sqlCmd.Parameters.AddWithValue("@PatientId", patient.PatientId);
                            sqlCmd.ExecuteNonQuery();
                        }
                    }
                });
                await Task.Run(() =>
                {
                    using (SqlConnection sqlConn = new SqlConnection(_connectionString))
                    {
                        using (SqlCommand sqlCmd = new SqlCommand("USP_UpdateEmailClientSibling", sqlConn))
                        {
                            sqlConn.Open();
                            sqlCmd.CommandType = CommandType.StoredProcedure;
                            sqlCmd.Parameters.AddWithValue("@PatientId", patient.PatientId);
                            sqlCmd.ExecuteNonQuery();
                        }
                    }
                });
            }
            else
            {
                patientDbContext.Entry(patient).State = EntityState.Added;
                await patientDbContext.Patient.AddAsync(patient);
                await patientDbContext.SaveChangesAsync();
            }



            var PatientLanguageMappinglst = patientDbContext.PatientLanguageMapping.Where(x => x.PatientId == patient.PatientId).ToList();
            patientDbContext.PatientLanguageMapping.RemoveRange(PatientLanguageMappinglst);
            patientDbContext.SaveChanges();


            foreach (var item in patientDto.SelectedLanguageType)
            {
                PatientLanguageMapping patientLanguageMapping = new PatientLanguageMapping();
                patientLanguageMapping.LanguageID = item;
                patientLanguageMapping.PatientId = patient.PatientId;
                patientLanguageMapping.PatientLanguageMappingId = 0;
                patientLanguageMapping.CreatedBy = Convert.ToInt32(patientDto.CreatedBy ?? 9999);
                patientDbContext.Entry(patientLanguageMapping).State = EntityState.Added;
                await patientDbContext.PatientLanguageMapping.AddAsync(patientLanguageMapping);
            }

            var PatientZoneMappinglst = patientDbContext.PatientZoneMapping.Where(x => x.PatientId == patient.PatientId).ToList();
            patientDbContext.PatientZoneMapping.RemoveRange(PatientZoneMappinglst);
            patientDbContext.SaveChanges();


            foreach (var item in patientDto.SelectedZoneType)
            {
                PatientZoneMapping patientZoneMapping = new PatientZoneMapping();
                patientZoneMapping.ZoneId = item;
                patientZoneMapping.PatientId = patient.PatientId;
                patientZoneMapping.PatientZoneMappingId = 0;
                patientZoneMapping.CreatedBy = Convert.ToInt32(patientDto.CreatedBy ?? 9999);
                patientDbContext.Entry(patientZoneMapping).State = EntityState.Added;
                await patientDbContext.PatientZoneMapping.AddAsync(patientZoneMapping);
            }




            var PatientSupervisorNotificationlst = patientDbContext.PatientNotificationSupervisorMapping.Where(x => x.PatientId == patient.PatientId).ToList();
            patientDbContext.PatientNotificationSupervisorMapping.RemoveRange(PatientSupervisorNotificationlst);
            patientDbContext.SaveChanges();


            foreach (var item in patientDto.SelectedNotificationSupervisor)
            {
                PatientNotificationSupervisorMapping patientNotificationSupervisorMapping = new PatientNotificationSupervisorMapping();
                patientNotificationSupervisorMapping.EmployeeId = item;
                patientNotificationSupervisorMapping.PatientId = patient.PatientId;
                patientNotificationSupervisorMapping.PatientNotificationId = 0;
                patientNotificationSupervisorMapping.CreatedBy = Convert.ToInt32(patientDto.CreatedBy ?? 9999);
                patientDbContext.Entry(patientNotificationSupervisorMapping).State = EntityState.Added;
                await patientDbContext.PatientNotificationSupervisorMapping.AddAsync(patientNotificationSupervisorMapping);
            }

            //Set DcPatient active|inactive based on client active checkbox
            DataSet ds2 = new DataSet();
            using (SqlConnection sqlConn = new SqlConnection(_connectionString))
            {
                using (SqlCommand sqlCmd = new SqlCommand("USP_SetActiveInActiveDCPatient", sqlConn))
                {
                    sqlCmd.CommandType = CommandType.StoredProcedure;
                    sqlCmd.Parameters.AddWithValue("@PatientId", patient.PatientId);
                    sqlCmd.Parameters.AddWithValue("@IsActive", patient.IsActive ?? false);

                    sqlConn.Open();
                    using (SqlDataAdapter sqlAdapter = new SqlDataAdapter(sqlCmd))
                    {
                        sqlAdapter.Fill(ds2);
                    }
                }
            }

            await patientDbContext.SaveChangesAsync();
            patientDto.PatientId= patient.PatientId;
            return await Task.FromResult(patientDto);
        }

        // Mapping isolated — easy to update when SP columns change
        private static PatientCustomDto MapToEntity(SqlDataReader reader) => new()
        {
            SiteId = reader.GetInt32("SiteId"),
            PatientId = reader.GetInt32("PatientId"),
            Color = reader.IsDBNull("Color") ? "" : reader.GetString("Color"),
            Phone = reader.IsDBNull("Phone") ? "" : reader.GetString("Phone"),
            IsInternalClient = reader.IsDBNull("IsInternalClient") ? false : reader.GetBoolean("IsInternalClient"),
            MiddleName = reader.IsDBNull("MiddleName") ? "" : reader.GetString("MiddleName"),
            FirstName = reader.IsDBNull("FirstName") ? "" : reader.GetString("FirstName"),
            LastName = reader.IsDBNull("LastName") ? "" : reader.GetString("LastName"),
            PatientLanguage = reader.IsDBNull("PatientLanguage") ? "" : reader.GetString("PatientLanguage"),
            ClientStatus = reader.IsDBNull("ClientStatus") ? "" : reader.GetString("ClientStatus"),
            StatusId = reader.IsDBNull("StatusId") ? 0 : reader.GetInt32("StatusId"),
            PatientZone = reader.IsDBNull("PatientZone") ? "" : reader.GetString("PatientZone"),
            SupervisorName = reader.IsDBNull("SupervisorName") ? "" : reader.GetString("SupervisorName"),
            CaseManager = reader.IsDBNull("CaseManager") ? "" : reader.GetString("CaseManager"),
            FundingSourceName = reader.IsDBNull("FundingSourceName") ? "" : reader.GetString("FundingSourceName"),
            TotalCount = reader.IsDBNull("TotalCount") ? 0 : reader.GetInt32("TotalCount")
        };
    }
}
