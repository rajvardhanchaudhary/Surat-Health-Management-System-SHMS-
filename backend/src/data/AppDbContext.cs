using Microsoft.EntityFrameworkCore;
using SuratHealthManagementSystem.Entities;

namespace SuratHealthManagementSystem.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<OPDRoster> OPDRosters { get; set; } = null!;

        // Assuming User entity DbSet exists
        public DbSet<User> Users { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<OPDRoster>(entity =>
            {
                entity.HasIndex(e => new { e.RosterDate, e.DoctorId }).IsUnique();
            });

            // Additional configuration if needed
        }
    }
}
