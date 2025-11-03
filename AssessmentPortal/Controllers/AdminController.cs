using AssessmentPortal.Data;
using AssessmentPortal.DTOs;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Globalization;

namespace AssessmentPortal.Controllers
{
    [ApiController]
    [Route("api/admin")]
    public class AdminController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AdminController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("results")]
        public async Task<IActionResult> GetAllResults(
            [FromQuery] string sortBy = "score",
            [FromQuery] string? from = null,
            [FromQuery] string? to = null)
        {
            try
            {
                var resultsQuery = _context.TestResults
                    .Include(r => r.User)
                    .Include(r => r.Skill)
                    .Include(r => r.Answers)
                    .ThenInclude(a => a.Question)
                    .AsQueryable();

                if (!string.IsNullOrEmpty(from) &&
                    DateTime.TryParseExact(from, "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal, out var fromDate))
                {
                    resultsQuery = resultsQuery.Where(r => r.SubmittedAt.Date >= fromDate.ToUniversalTime().Date);
                }

                if (!string.IsNullOrEmpty(to) &&
                    DateTime.TryParseExact(to, "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal, out var toDate))
                {
                    resultsQuery = resultsQuery.Where(r => r.SubmittedAt.Date <= toDate.ToUniversalTime().Date);
                }

                var results = await resultsQuery.ToListAsync();

                if (results == null || results.Count == 0)
                    return Ok(new List<AdminResultDto>());

                results = sortBy.ToLower() switch
                {
                    "date" => results.OrderByDescending(r => r.SubmittedAt).ToList(),
                    _ => results.OrderByDescending(r => r.Score).ToList()
                };

                var dtoResults = results.Select(r => new AdminResultDto
                {
                    Username = r.User.Username,
                    SkillName = r.Skill.Name,
                    Score = r.Score,
                    TotalQuestions = r.Answers.Count,
                    Complexity = r.Answers.Select(a => a.Question.Complexity.ToString()).FirstOrDefault(),
                    SubmittedAt = r.SubmittedAt
                }).ToList();

                return Ok(dtoResults);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = ex.Message });
            }
        }
    }
}