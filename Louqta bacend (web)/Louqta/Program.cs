var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Swagger (Swashbuckle)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Dependency Injection
builder.Services.AddScoped<LouqtaDataAccessLayer.InterFaces.IClientRepository, LouqtaDataAccessLayer.ClientsRepository.Clients>();
builder.Services.AddScoped<LouqtaBusinessLayer.Interfaces.IClientService, LouqtaBusinessLayer.ClientServices>();

// Configure CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Louqta API V1");
        c.RoutePrefix = string.Empty; // Swagger in root
    });
}

// Use static files (wwwroot)
app.UseStaticFiles();

// Enable CORS
app.UseCors("AllowAll");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
