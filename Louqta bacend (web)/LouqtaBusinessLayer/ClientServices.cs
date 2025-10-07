using LouqtaBusinessLayer.Interfaces;
using LouqtaDataAccessLayer.Entities;
using LouqtaDataAccessLayer.InterFaces;
using System;
using System.Threading.Tasks;
using BCrypt.Net;

namespace LouqtaBusinessLayer
{
    public class ClientServices : IClientService
    {
        private readonly IClientRepository _ClientRepository;

        public ClientServices(IClientRepository _Service)
        {
            _ClientRepository = _Service;
        }

        public async Task<int> RegisterClientAsync(Person dto)
        {
            try
            {
                if (!string.IsNullOrEmpty(dto.PasswordHash))
                {
                    // تشفير الباسورد باستخدام BCrypt
                    dto.PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.PasswordHash);
                }

                return await _ClientRepository.RegisterClientAsync(dto);
            }
            catch
            {
                throw;
            }
        }

        public async Task<int> RegisterSellerAsync(Person dto)
        {
            try
            {
                if (!string.IsNullOrEmpty(dto.PasswordHash))
                {
                    // تشفير الباسورد باستخدام BCrypt
                    dto.PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.PasswordHash);
                }

                return await _ClientRepository.RegisterSellerAsync(dto);
            }
            catch
            {
                throw;
            }
        }
    }
}
