using AssessmentPortal.DTOs;
using AssessmentPortal.Models;
using AssessmentPortal.Services;
using Microsoft.AspNetCore.Mvc;

namespace AssessmentPortal.Controllers
{
    [ApiController]
    [Route("api/questions")]
    public class QuestionController : ControllerBase
    {
        private readonly QuestionService _questionService;

        public QuestionController(QuestionService questionService)
        {
            _questionService = questionService;
        }

        [HttpPost]
        public async Task<IActionResult> AddQuestion([FromBody] QuestionDto dto)
        {
            try
            {
                await _questionService.AddQuestionAsync(dto);
                return Ok(new { message = "Question added." });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpGet("skill/{skillId}")]
        public async Task<IActionResult> GetQuestions(int skillId)
        {
            try
            {
                var questions = await _questionService.GetQuestionsBySkillAsync(skillId);
                if (questions == null || !questions.Any())
                    return NotFound(new { message = "No questions found for this skill." });

                return Ok(questions);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = ex.Message });
            }
        }

        [HttpGet("skill/{skillId}/complexity/{complexity}")]
        public async Task<IActionResult> GetQuestionsByComplexity(int skillId, ComplexityLevel complexity, [FromQuery] int count = 15)
        {
            try
            {
                var questions = await _questionService.GetRandomQuestionsBySkillAndComplexityAsync(skillId, complexity, count);
                if (questions == null || !questions.Any())
                    return NotFound(new { message = "No questions found for this skill and complexity level." });

                return Ok(questions);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = ex.Message });
            }
        }
    }
}