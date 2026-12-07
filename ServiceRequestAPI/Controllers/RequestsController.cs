
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ServiceRequestAPI.Models;
using ServiceRequestAPI.Data;

namespace ServiceRequestAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RequestsController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Constructor: receives database context
        public RequestsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/requests
        [HttpGet]
        public async Task<IActionResult> GetAllRequests()
        {
            var requests = await _context.ServiceRequests.ToListAsync();

            return Ok(requests);
        }

        // GET: api/requests/1
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetRequestById(int id)
        {
            var request = await _context.ServiceRequests
                .FirstOrDefaultAsync(r => r.Id == id);

            if (request == null)
            {
                return NotFound("Request not found.");
            }

            return Ok(request);
        }

        // POST: api/requests
        [HttpPost]
        public async Task<IActionResult> CreateRequest(ServiceRequest request)
        {
            _context.ServiceRequests.Add(request);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetRequestById),
                new { id = request.Id },
                request
            );
        }
    }
}
