using AppSales.WebApi.Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace AppSales.WebApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Sale> Sales { get; set; }
        public DbSet<SaleDetail> SaleDetails { get; set; }
        public DbSet<PaymentType> PaymentTypes { get; set; }
    }
}