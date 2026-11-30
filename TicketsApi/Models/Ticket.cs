public class Ticket
{
    public int Id { get; set; }
    public required string Title { get; set;}
    public required string Description { get; set; }
    public TicketPriority Priority { get; set; }
    public TicketStatus Status { get; set; }
    public DateTime OpenDate { get; set; }

}