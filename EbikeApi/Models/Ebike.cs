namespace EbikeApi.Models
{
    public class Ebike
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public int Charge { get; set; }
        public int Power { get; set; }
        public string Url { get; set; } = string.Empty;
    }
}
