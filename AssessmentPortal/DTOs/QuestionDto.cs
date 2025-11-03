using AssessmentPortal.Models;
using System.Collections.Generic;

namespace AssessmentPortal.DTOs
{
    public class QuestionDto
    {
        public int SkillId { get; set; }
        public string QuestionText { get; set; }
        public string Explanation { get; set; }
        public ComplexityLevel Complexity { get; set; } // Matches the enum in Models
        public List<OptionDto> Options { get; set; }
    }
}