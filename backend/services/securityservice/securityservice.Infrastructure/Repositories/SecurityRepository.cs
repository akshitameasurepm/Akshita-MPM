using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using securityservice.Application.Interfaces;
using System;
using System.Collections.Generic;
using System.Data;
using System.Text;

namespace securityservice.Infrastructure.Repositories
{
    public class SecurityRepository:ISecurityRepository
    {
        private readonly string? _connectionString;
        public SecurityRepository(IConfiguration config)
        {
            _connectionString = config?.GetConnectionString("MPM");
        }

        public int IsUserActive(string userName, int userType, int siteId)
        {
            DataTable dataTable = new DataTable();

            using var sqlConn = new SqlConnection(_connectionString);
            using var sqlCmd = new SqlCommand("sp_IsUserActive", sqlConn);

            sqlCmd.CommandType = CommandType.StoredProcedure;
            sqlCmd.Parameters.AddWithValue("@UserType", userType);
            sqlCmd.Parameters.AddWithValue("@UserName", userName);
            sqlCmd.Parameters.AddWithValue("@SiteId", siteId);

            sqlConn.Open();

            using var adapter = new SqlDataAdapter(sqlCmd);
            adapter.Fill(dataTable);

            return (dataTable.Rows.Count > 0)
                ? Convert.ToInt32(dataTable.Rows[0][0])
                : 0;
        }

        public DataSet CheckTwofactorEnabled(string userName, int siteId)
        {
            DataSet ds = new DataSet();

            using var sqlConn = new SqlConnection(_connectionString);
            using var sqlCmd = new SqlCommand("USP_GetTwoFactordetails", sqlConn);

            sqlCmd.CommandType = CommandType.StoredProcedure;
            sqlCmd.Parameters.AddWithValue("@UserName", userName);
            sqlCmd.Parameters.AddWithValue("@SiteId", siteId);

            sqlConn.Open();

            using var adapter = new SqlDataAdapter(sqlCmd);
            adapter.Fill(ds);

            return ds;
        }
    }
}
