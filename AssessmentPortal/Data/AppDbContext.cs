
using Microsoft.EntityFrameworkCore;
using AssessmentPortal.Models;

namespace AssessmentPortal.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Skill> Skills { get; set; }
        public DbSet<Question> Questions { get; set; }
        public DbSet<Option> Options { get; set; }
        public DbSet<TestResult> TestResults { get; set; }
        public DbSet<TestAnswer> TestAnswers { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Username)
                .IsUnique();

            modelBuilder.Entity<Question>()
                .HasMany(q => q.Options)
                .WithOne(o => o.Question)
                .HasForeignKey(o => o.QuestionId);

            modelBuilder.Entity<Question>()
                .HasOne(q => q.Skill)
                .WithMany(s => s.Questions)
                .HasForeignKey(q => q.SkillId);

            modelBuilder.Entity<Question>()
                .Property(q => q.Complexity)
                .HasConversion<int>();
            // Store enum as string

            modelBuilder.Entity<TestResult>()
                .HasMany(tr => tr.Answers)
                .WithOne(a => a.TestResult)
                .HasForeignKey(a => a.TestResultId);

            base.OnModelCreating(modelBuilder);
        }
    }
}