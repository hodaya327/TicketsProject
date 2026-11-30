public class TicketResponseDto
{
    public int Id { get; set; }
    public string Title { get; set;}
    public string Description { get; set; }
    public TicketPriority Priority { get; set; }
    public TicketStatus Status { get; set; }
    public DateTime OpenDate { get; set; }

}