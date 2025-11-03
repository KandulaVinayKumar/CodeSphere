namespace AssessmentPortal.Models
{

public enum ComplexityLevel
{
    Basic = 0,
    Intermediate = 1,
    Advanced = 2
}


public class Question
{
    public int Id { get; set; }
    public int SkillId { get; set; }
    public string QuestionText { get; set; }
    public string Explanation { get; set; }
    public ComplexityLevel Complexity { get; set; } // New property

    public Skill Skill { get; set; }
    public ICollection<Option> Options { get; set; }
}
}
