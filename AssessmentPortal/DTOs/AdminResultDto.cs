namespace AssessmentPortal.DTOs
{
    public class AdminResultDto
    {
        public string Username { get; set; }
        public string SkillName { get; set; }
        public int Score { get; set; }
        public int TotalQuestions { get; set; }
        public string Complexity { get; set; }
        public DateTime SubmittedAt { get; set; }

        public double Percentage
        {
            get
            {
                if (TotalQuestions > 0)
                {
                    return Math.Round((double)Score / TotalQuestions * 100, 2);
                }
                else
                {
                    return 0;
                }
            }
        }
            }
}