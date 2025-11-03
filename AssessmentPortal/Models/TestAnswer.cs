

namespace AssessmentPortal.Models
{

    public class TestAnswer
    {
        public int Id { get; set; }
        public int TestResultId { get; set; }
        public int QuestionId { get; set; }
        public int SelectedOptionId { get; set; }
        public bool IsCorrect { get; set; }

        public TestResult TestResult { get; set; }
        public Question Question { get; set; }
        public Option SelectedOption { get; set; }
    }
}
