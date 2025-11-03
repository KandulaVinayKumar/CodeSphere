using AssessmentPortal.Data;
using AssessmentPortal.DTOs;
using AssessmentPortal.Models;
using Microsoft.EntityFrameworkCore;

namespace AssessmentPortal.Services
{
    public class TestService
    {
        private readonly AppDbContext _context;

        public TestService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<TestResult> SubmitTestAsync(TestSubmissionDto dto)
        {
            int score = 0;
            var answers = new List<TestAnswer>();

            foreach (var answerDto in dto.Answers)
            {
                var option = await _context.Options.FindAsync(answerDto.SelectedOptionId);
                bool isCorrect = option?.IsCorrect ?? false;
                if (isCorrect) score++;

                answers.Add(new TestAnswer
                {
                    QuestionId = answerDto.QuestionId,
                    SelectedOptionId = answerDto.SelectedOptionId,
                    IsCorrect = isCorrect
                });
            }

            var result = new TestResult
            {
                UserId = dto.UserId,
                SkillId = dto.SkillId,
                Score = score,
                Answers = answers
            };

            _context.TestResults.Add(result);
            await _context.SaveChangesAsync();

            return result;
        }

        public async Task<TestResult> GetResultAsync(int resultId)
        {
            return await _context.TestResults
                .Include(r => r.Answers)
                .ThenInclude(a => a.Question)
                .ThenInclude(q => q.Options)
                .Include(r => r.Answers)
                .ThenInclude(a => a.SelectedOption)
                .FirstOrDefaultAsync(r => r.Id == resultId);
        }
    }
}
