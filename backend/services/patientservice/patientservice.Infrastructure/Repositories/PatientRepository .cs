using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.SqlServer.Management.Smo;
using patientservice.Application.DTOs;
using patientservice.Application.Interfaces;
using patientservice.Infrastructure.Helpers;
using System;
using System.Collections.Generic;
using System.Data;
using System.Text;

namespace patientservice.Infrastructure.Repositories
{
    //public class PatientRepository : IPatientRepository
    //{
    //    private readonly string? _connectionString;

    //    public PatientRepository(IConfiguration configuration)
    //    {
    //        _connectionString = configuration.GetConnectionString("MPM");
    //    }


    //    public async Task<List<PatientCustomDto>> GetAllPatientByCustomData(PatientRequest request)
    //    {
    //        List<PatientCustomDto> client = new List<PatientCustomDto>();
    //        DataTable dt = new DataTable();
    //        await Task.Run(() =>
    //        {
    //            using (SqlConnection sqlConn = new SqlConnection(_connectionString))
    //            {
    //                using (SqlCommand sqlCmd = new SqlCommand("GetAllClientGridData", sqlConn))
    //                {
    //                    sqlConn.Open();
    //                    sqlCmd.CommandType = CommandType.StoredProcedure;
    //                    sqlCmd.Parameters.AddWithValue("@SiteId", request.SiteId);
    //                    sqlCmd.Parameters.AddWithValue("@NonBillable", request.IsInternalClient);
    //                    sqlCmd.Parameters.AddWithValue("@StatusId", request.StatusId);
    //                    sqlCmd.Parameters.AddWithValue("@ZoneIds", request.ZoneIds);
    //                    sqlCmd.Parameters.AddWithValue("@EmployeeId", request.EmployeeId);
    //                    sqlCmd.Parameters.AddWithValue("@TeamOnly", request.TeamOnly);
    //                    using (SqlDataAdapter sqlAdapter = new SqlDataAdapter(sqlCmd))
    //                    {
    //                        sqlAdapter.Fill(dt);
    //                    }
    //                }
    //            }
    //        });
    //        if (dt != null && dt.Rows.Count > 0)
    //        {
    //            client = dt.ToList<PatientCustomDto>();
    //        }
    //        return client;
    //    }
    //}



    public class PatientRepository : IPatientRepository
    {
        private readonly string? _connectionString;
        private readonly ILogger<PatientRepository> _logger;

        public PatientRepository(IConfiguration configuration, ILogger<PatientRepository> logger)
        {
            _connectionString = configuration.GetConnectionString("MPM");
            _logger = logger;
        }

        public async Task<IReadOnlyList<PatientCustomDto>> GetAllPatients(
            PatientRequest request,
            CancellationToken cancellationToken = default)
        {
            var patients = new List<PatientCustomDto>();

            await using var connection = new SqlConnection(_connectionString);
            await using var command = new SqlCommand("GetAllClientGridData", connection)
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

            await connection.OpenAsync(cancellationToken);

            _logger.LogInformation("Executing GetAllClientGridData for SiteId: {SiteId}", request.SiteId);

            await using var reader = await command.ExecuteReaderAsync(cancellationToken);

            while (await reader.ReadAsync(cancellationToken))
            {
                patients.Add(MapToEntity(reader));
            }

            return patients;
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
        };
    }
}
