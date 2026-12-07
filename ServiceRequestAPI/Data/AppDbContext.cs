using Microsoft.EntityFrameworkCore;
using ServiceRequestAPI.Models;

namespace ServiceRequestAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<ServiceRequest> ServiceRequests { get; set; }
    }
}