using Microsoft.Data.SqlClient;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LouqtaDataAccessLayer.ClientsRepository
{
    public class Clients:InterFaces.IClientRepository
    {
        public async Task<int> RegisterClientAsync(Entities.Person dto)
        {
            int newPersonId = 0;

            using (SqlConnection conn = new SqlConnection(DbHelper.ConnectionString))
            using (SqlCommand cmd = new SqlCommand("RegisterPerson", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                // معاملات أساسية
                cmd.Parameters.AddWithValue("@FullName", dto.FullName);
                cmd.Parameters.AddWithValue("@Email", dto.Email);
                cmd.Parameters.AddWithValue("@PasswordHash",(object) dto.PasswordHash??DBNull.Value);
                cmd.Parameters.AddWithValue("@RoleName", "Client");

                // معاملات اختيارية
                cmd.Parameters.AddWithValue("@GenderId", (object)dto.GenderId ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@DateOfBirth", (object)dto.DateOfBirth ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@NationalityId", (object)dto.NationalityId ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@ProfileImage", (object)dto.ProfileImage ?? DBNull.Value);

                // بيانات البائع
                cmd.Parameters.AddWithValue("@StoreName", (object)dto.Seller.StoreName ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@CommercialLicensePath", (object)dto.Seller.CommercialLicensePath ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@SellerIdentityPath", (object)dto.Seller.SellerIdentityPath ?? DBNull.Value);

                await conn.OpenAsync();

                object result = await cmd.ExecuteScalarAsync();

                if (result != null && int.TryParse(result.ToString(), out int id))
                {
                    newPersonId = id;
                }
            }

            return newPersonId;
        }
        public async Task<int> RegisterSellerAsync(Entities.Person dto)
        {
            int newPersonId = 0;

            using (SqlConnection conn = new SqlConnection(DbHelper.ConnectionString))
            using (SqlCommand cmd = new SqlCommand("RegisterPerson", conn))
            {
                cmd.CommandType = CommandType.StoredProcedure;

                // معاملات أساسية
                cmd.Parameters.AddWithValue("@FullName", dto.FullName);
                cmd.Parameters.AddWithValue("@Email", dto.Email);
                cmd.Parameters.AddWithValue("@PasswordHash", dto.PasswordHash);
                cmd.Parameters.AddWithValue("@RoleName", "Seller");

                // معاملات اختيارية
                cmd.Parameters.AddWithValue("@GenderId", (object)dto.GenderId ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@DateOfBirth", (object)dto.DateOfBirth ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@NationalityId", (object)dto.NationalityId ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@ProfileImage", (object)dto.ProfileImage ?? DBNull.Value);

                // بيانات البائع
                cmd.Parameters.AddWithValue("@StoreName", (object)dto.Seller.StoreName ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@CommercialLicensePath", (object)dto.Seller.CommercialLicensePath ?? DBNull.Value);
                cmd.Parameters.AddWithValue("@SellerIdentityPath", (object)dto.Seller.SellerIdentityPath ?? DBNull.Value);

                await conn.OpenAsync();

                object result = await cmd.ExecuteScalarAsync();

                if (result != null && int.TryParse(result.ToString(), out int id))
                {
                    newPersonId = id;
                }
            }

            return newPersonId;
        }
    }
}

