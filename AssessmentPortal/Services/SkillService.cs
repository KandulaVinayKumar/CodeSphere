

using AssessmentPortal.Data;
using AssessmentPortal.DTOs;
using AssessmentPortal.Models;
using Microsoft.EntityFrameworkCore;

namespace AssessmentPortal.Services
{
    public class SkillService
    {
        private readonly AppDbContext _context;

        public SkillService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Skill>> GetAllSkillsAsync()
        {
            return await _context.Skills.ToListAsync();
        }

        public async Task<string> AddSkillAsync(SkillDto dto)
        {
            var existingSkill = await _context.Skills
                .FirstOrDefaultAsync(s => s.Name.ToLower() == dto.Name.ToLower());

            if (existingSkill != null)
            {
                return "Skill already exists";
            }

            var skill = new Skill
            {
                Name = dto.Name
            };
            _context.Skills.Add(skill);
            await _context.SaveChangesAsync();

            return "Skill added successfully";
        }
    }
}