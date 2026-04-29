using System.Data;

namespace securityservice.Application.Interfaces
{
    public interface ISecurityRepository
    {
        public int IsUserActive(string userName, int userType, int siteId);
        public DataSet CheckTwofactorEnabled(string userName, int siteId);
    }
}
