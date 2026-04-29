using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Application.DTOs
{
    public class BaseDto
    {
        public DateTime? CreateDate { get; set; }
        public int? CreatedBy { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int? UpdatedBy { get; set; }
        public string Message { get; set; }
        public bool IsSuccess { get; set; }

        public int TenantId { get; set; }
        public static string Base64Encode(string plainText)
        {
            var plainTextBytes = System.Text.Encoding.UTF8.GetBytes(plainText);
            return System.Convert.ToBase64String(plainTextBytes);
        }
    }
}
