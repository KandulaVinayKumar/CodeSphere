using AssessmentPortal.Data;
using AssessmentPortal.DTOs;
using AssessmentPortal.Models;
using Microsoft.EntityFrameworkCore;

namespace AssessmentPortal.Services
{
    public class QuestionService
    {
        private readonly AppDbContext _context;

        public QuestionService(AppDbContext context)
        {
            _context = context;
        }

        public async Task AddQuestionAsync( QuestionDto dto)
        {
            var skillExists = await _context.Skills.AnyAsync(s => s.Id == dto.SkillId);
            if (!skillExists)
                throw new Exception("SkillId does not exist.");

            var question = new Question
            {
                SkillId = dto.SkillId,
                QuestionText = dto.QuestionText,
                Explanation = dto.Explanation,
                Complexity = dto.Complexity,
                Options = dto.Options.Select(o => new Option
                {
                    OptionText = o.OptionText,
                    IsCorrect = o.IsCorrect
                }).ToList()
            };

            _context.Questions.Add(question);
            await _context.SaveChangesAsync();
        }
        // public async Task<List<Question>> GetQuestionsBySkillAndComplexityAsync(int skillId, ComplexityLevel complexity)
        // {
        //     return await _context.Questions
        //         .Include(q => q.Options)
        //         .Where(q => q.SkillId == skillId && q.Complexity == complexity)
        //         .ToListAsync();
        // }

        public async Task<List<Question>> GetRandomQuestionsBySkillAndComplexityAsync(int skillId, ComplexityLevel complexity, int maxQuestions = 15)
        {
            return await _context.Questions
                .Include(q => q.Options)
                .Where(q => q.SkillId == skillId && q.Complexity == complexity)
                .OrderBy(q => Guid.NewGuid()) // ✅ Randomize
                .Take(maxQuestions)           // ✅ Limit to 15
                .ToListAsync();
        }


        public async Task<List<Question>> GetQuestionsBySkillAsync(int skillId)
        {
            return await _context.Questions
                .Include(q => q.Options)
                .Where(q => q.SkillId == skillId)
                .ToListAsync();
        }
    }
}
