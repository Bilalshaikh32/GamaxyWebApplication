using GamaxyWebApplication.Models;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

public class GamerPlayinghistory
{
    [Key]
    public int PlayHistoryId { get; set; }

    public int? PremiumGameId { get; set; }  // Dynamic premium games
    [ForeignKey("PremiumGameId")]
    public Game? PremiumGame { get; set; }   // ✅ add this

    public string? StaticGameName { get; set; } // Free/static games

    public int? GamerId { get; set; }
    public int? UserId { get; set; }
    public DateTime PlayedOn { get; set; }

    public int? GameId { get; set; }  // Uploaded games
    [ForeignKey("GameId")]
    public Game? Game { get; set; }   // ✅ for uploaded games

    public string? GameName { get; set; }
    public Gamer? Gamer { get; set; }
    public User? User { get; set; }
    public int? Score { get; set; }
    public int? Duration { get; set; }
}
