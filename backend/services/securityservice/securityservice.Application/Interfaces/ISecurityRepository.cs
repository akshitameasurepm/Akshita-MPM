using System;
using System.Collections.Generic;
using System.Data;
using System.Text;

namespace securityservice.Application.Interfaces
{
    public interface ISecurityRepository
    {
        public int IsUserActive(string userName, int userType, int siteId);
        public DataSet CheckTwofactorEnabled(string userName, int siteId);
    }
}
