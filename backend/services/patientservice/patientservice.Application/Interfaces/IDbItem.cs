using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Application.Interfaces
{
    public interface IDbItem
    {
        DateTime CreateDate { get; set; }
        DateTime? UpdateDate { get; set; }
        int CreatedBy { get; set; }
        int? UpdatedBy { get; set; }

    }
}
