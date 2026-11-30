using System.ComponentModel.DataAnnotations;
public class CreateTicketDto
{
    [Required]
    [StringLength(100, MinimumLength = 2)]
    public string Title { get; set;}
    [Required]
    [StringLength(1000, MinimumLength = 2)]
    public string Description { get; set; }
    
    [EnumDataType(typeof(TicketPriority))]   
    public TicketPriority Priority { get; set; }
}