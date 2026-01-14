using Microsoft.AspNetCore.Mvc;
using EbikeApi.Models;
using System.Text.Json;

namespace EbikeApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EbikeController : ControllerBase
    {
        private readonly ILogger<EbikeController> _logger;

        public EbikeController(ILogger<EbikeController> logger)
        {
            _logger = logger;
        }

        private static List<Ebike> _ebikes = new List<Ebike>
        {
            new Ebike { Id = 1, Name = "Urban Cruiser", Description = "Comfortable city e-bike with long range.", Price = 1799, Charge = 520, Power = 250, Url = "images/urban-cruiser.webp" },
            new Ebike { Id = 2, Name = "Mountain Explorer", Description = "Robust e-bike for off-road adventures.", Price = 2399, Charge = 600, Power = 350, Url = "images/mountain-explorer.jpg" },
            new Ebike { Id = 3, Name = "Speedster Pro", Description = "High-speed e-bike for daily commuting.", Price = 2099, Charge = 480, Power = 300, Url = "images/speedster-pro.jpg" }
        };

        [HttpGet]
        public ActionResult<IEnumerable<Ebike>> GetAll()
        {
            return Ok(_ebikes);
        }

        [HttpGet("{id}")]
        public ActionResult<Ebike> GetById(int id)
        {
            var ebike = _ebikes.FirstOrDefault(e => e.Id == id);
            if (ebike == null) return NotFound();
            return Ok(ebike);
        }

        [HttpPost]
        public ActionResult<Ebike> Create(Ebike ebike)
        {
            // Log the incoming JSON payload to console
            Console.WriteLine("\n=== POST REQUEST RECEIVED ===");
            Console.WriteLine("Incoming JSON payload:");
            Console.WriteLine(JsonSerializer.Serialize(ebike, new JsonSerializerOptions { WriteIndented = true }));

            ebike.Id = _ebikes.Max(e => e.Id) + 1;
            _ebikes.Add(ebike);

            // Log the response to console
            Console.WriteLine("\nResponse JSON (with assigned ID):");
            Console.WriteLine(JsonSerializer.Serialize(ebike, new JsonSerializerOptions { WriteIndented = true }));
            Console.WriteLine("=========================\n");

            return CreatedAtAction(nameof(GetById), new { id = ebike.Id }, ebike);
        }

        [HttpPut("{id}")]
        public ActionResult Update(int id, Ebike ebike)
        {
            var existing = _ebikes.FirstOrDefault(e => e.Id == id);
            if (existing == null) return NotFound();

            existing.Name = ebike.Name;
            existing.Description = ebike.Description;
            existing.Price = ebike.Price;
            existing.Charge = ebike.Charge;
            existing.Power = ebike.Power;
            existing.Url = ebike.Url;

            return NoContent();
        }

        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            var ebike = _ebikes.FirstOrDefault(e => e.Id == id);
            if (ebike == null) return NotFound();

            _ebikes.Remove(ebike);
            return NoContent();
        }
    }
}
