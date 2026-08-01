using System.ComponentModel.DataAnnotations;

namespace AppSales.WebApi.Data.Entities
{
    public class Sale
    {
        public int Id { get; set; }
        public DateTime Date { get; set; } = DateTime.Now;

        [Required]
        public string CustomerName { get; set; } = string.Empty;

        public int PaymentTypeId { get; set; }

        public decimal TotalAmount { get; set; }

        public List<SaleDetail> SaleDetails { get; set; } = new List<SaleDetail>();
    }
}