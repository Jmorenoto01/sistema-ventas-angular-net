using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AppSales.WebApi.Data;

namespace AppSales.WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProductosController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetProductos()
        {
            var ventas = await _context.Sales.ToListAsync();
            return Ok(ventas);
        }
    }
}