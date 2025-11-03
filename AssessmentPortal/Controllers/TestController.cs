using AssessmentPortal.DTOs;
using AssessmentPortal.Services;
using Microsoft.AspNetCore.Mvc;

namespace AssessmentPortal.Controllers
{
    [ApiController]
    [Route("api/test")]
    public class TestController : ControllerBase
    {
        private readonly TestService _testService;

        public TestController(TestService testService)
        {
            _testService = testService;
        }

        [HttpPost("submit")]
        public async Task<IActionResult> SubmitTest(TestSubmissionDto dto)
        {
            var result = await _testService.SubmitTestAsync(dto);
            return Ok(result);
        }

        [HttpGet("result/{id}")]
        public async Task<IActionResult> GetResult(int id)
        {
            var result = await _testService.GetResultAsync(id);
            if (result == null) return NotFound("Result not found.");
            return Ok(result);
        }
    }
}
