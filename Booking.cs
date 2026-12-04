namespace EventManagement.API.Models
{
    public class Booking
    {
        public int Id { get; set; }

        public int UserId { get; set; }

        public int EventId { get; set; }

        public int Quantity { get; set; }

        public decimal TotalAmount { get; set; }

        public string BookingStatus { get; set; } = "Pending";

        public DateTime BookingDate { get; set; } = DateTime.UtcNow;
    }
}
