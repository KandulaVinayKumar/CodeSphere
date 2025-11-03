
namespace AssessmentPortal.Models
{

    public class TestResult
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public int SkillId { get; set; }
        public int Score { get; set; }
        public DateTime SubmittedAt { get; set; } = DateTime.UtcNow;

        public User User { get; set; }
        public Skill Skill { get; set; }
        public ICollection<TestAnswer> Answers { get; set; }
    }
}
