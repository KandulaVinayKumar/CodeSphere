
using AssessmentPortal.DTOs;
using AssessmentPortal.Services;
using Microsoft.AspNetCore.Mvc;

namespace AssessmentPortal.Controllers
{
    [ApiController]
    [Route("api/skills")]
    public class SkillController : ControllerBase
    {
        private readonly SkillService _skillService;

        public SkillController(SkillService skillService)
        {
            _skillService = skillService;
        }

        [HttpGet]
        public async Task<IActionResult> GetSkills()
        {
            var skills = await _skillService.GetAllSkillsAsync();
            return Ok(skills);
        }

        [HttpPost]
        public async Task<IActionResult> AddSkill([FromBody] SkillDto dto)
        {
            var resultMessage = await _skillService.AddSkillAsync(dto);
            return Ok(new { message = resultMessage, skillName = dto.Name });
        }
    }
}