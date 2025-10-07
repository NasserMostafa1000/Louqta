using LouqtaBusinessLayer;
using LouqtaBusinessLayer.Interfaces;
using LouqtaDataAccessLayer.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Louqta.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClientsController : ControllerBase
    {
        private readonly IClientService _clientService;

        public ClientsController(IClientService clientService)
        {
            _clientService = clientService;
        }

        /// <summary>
        /// تسجيل عميل
        /// </summary>
        [HttpPost("register-client")]
        public async Task<IActionResult> RegisterClient([FromBody] Person dto)
        {
          

            if (dto.RoleName != "Client")
                dto.RoleName = "Client"; // نتأكد أنه عميل

            try
            {
                int newClientId = await _clientService.RegisterClientAsync(dto);
                return Ok(new { PersonId = newClientId });
            }
            catch (Exception ex)
            {
                // هنا ممكن تعمل logging
                return StatusCode(500, ex.Message);
            }
        }

        /// <summary>
        /// تسجيل بائع
        /// </summary>
        [HttpPost("register-seller")]
        public async Task<IActionResult> RegisterSeller([FromBody] Person dto)
        {
            if (dto == null)
                return BadRequest("Person data is required.");

            if (dto.RoleName != "Seller")
                dto.RoleName = "Seller"; // نتأكد أنه بائع

            // تحقق من بيانات البائع المطلوبة
            //if (string.IsNullOrEmpty(dto.Seller?.StoreName) ||
            //    string.IsNullOrEmpty(dto.Seller?.CommercialLicensePath) ||
            //    string.IsNullOrEmpty(dto.Seller?.SellerIdentityPath))
            //{
            //    return BadRequest("Seller must provide store and document data.");
            //}

            try
            {
                int newSellerId = await _clientService.RegisterSellerAsync(dto);
                return Ok(new { PersonId = newSellerId });
            }
            catch (Exception ex)
            {
                // هنا ممكن تعمل logging
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost("UploadCommercialLicensePathImage")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        
        public async Task<ActionResult> UploadCommercialLicensePathImage(IFormFile imageFile)
        {
            if (imageFile == null || imageFile.Length == 0)
            {
                return BadRequest("No file uploaded.");
            }
            var uploadDirectory = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "CommercialLicenses");
            if (!Directory.Exists(uploadDirectory))
            {
                Directory.CreateDirectory(uploadDirectory);
            }
            var fileName = Guid.NewGuid().ToString() + Path.GetExtension(imageFile.FileName);
            var filePath = Path.Combine(uploadDirectory, fileName);
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await imageFile.CopyToAsync(stream);
            }

            // استخدام نفس مسار ProductsImages لجميع الدوال
            var fileUrl = $"/CommercialLicenses/{fileName}";
            return Ok(new { ImageUrl = fileUrl });
        }

        [HttpPost("UploadSellerIdentityPathImage")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]

        public async Task<ActionResult> UploadSellerIdentityPathImage(IFormFile imageFile)
        {
            if (imageFile == null || imageFile.Length == 0)
            {
                return BadRequest("No file uploaded.");
            }
            var uploadDirectory = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "SelleresIdentities");
            if (!Directory.Exists(uploadDirectory))
            {
                Directory.CreateDirectory(uploadDirectory);
            }
            var fileName = Guid.NewGuid().ToString() + Path.GetExtension(imageFile.FileName);
            var filePath = Path.Combine(uploadDirectory, fileName);
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await imageFile.CopyToAsync(stream);
            }

            // استخدام نفس مسار ProductsImages لجميع الدوال
            var fileUrl = $"/SelleresIdentities/{fileName}";
            return Ok(new { ImageUrl = fileUrl });
        }

    }
}
