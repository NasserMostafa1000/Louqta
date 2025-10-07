using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LouqtaBusinessLayer.Interfaces
{
    public interface IClientService
    {
        Task<int> RegisterClientAsync(LouqtaDataAccessLayer.Entities.Person dto);
        Task<int> RegisterSellerAsync(LouqtaDataAccessLayer.Entities.Person dto);
    }
}
