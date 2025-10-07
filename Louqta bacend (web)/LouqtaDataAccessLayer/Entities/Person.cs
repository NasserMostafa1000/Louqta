using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static LouqtaDataAccessLayer.Entities.Person;

namespace LouqtaDataAccessLayer.Entities
{
    public class Person
    {
            public string FullName { get; set; }
            public string Email { get; set; }
            public string? PasswordHash { get; set; }
            public byte? GenderId { get; set; }
            public DateTime? DateOfBirth { get; set; }
            public string RoleName { get; set; } // "Client" أو "Seller"
            public int? NationalityId { get; set; }
            public string? ProfileImage { get; set; }
        public Sellerinfo Seller { get; set; } = new Sellerinfo();  // هنا property بدل class داخلي فقط

        // بيانات البائع (اختيارية)
        public class Sellerinfo
            {
            public string? StoreName { get; set; }
            public string? CommercialLicensePath { get; set; }
            public string? SellerIdentityPath { get; set; }
            }
        }

    }

