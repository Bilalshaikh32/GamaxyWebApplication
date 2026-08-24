using System.ComponentModel.DataAnnotations;

namespace GamaxyWebApplication
{
    public class Contact
    {
        [Key]
        public int Id { get; set; }
        public string? Message { get; set; }
        public string? Name { get; set; }
        public string? Email { get; set; }
        public string? Subject { get; set; }
    }
}
