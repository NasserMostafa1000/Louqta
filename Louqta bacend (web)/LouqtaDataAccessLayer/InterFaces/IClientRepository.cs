using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LouqtaDataAccessLayer.InterFaces
{
    public interface IClientRepository
    {
        Task<int> RegisterSellerAsync(Entities.Person dto);
        Task<int> RegisterClientAsync(Entities.Person dto);
    }
}
