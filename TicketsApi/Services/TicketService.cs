using System;
using Microsoft.EntityFrameworkCore;
public class TicketService: ITicketService
{
    private readonly AppDbContext _context;
    public TicketService(AppDbContext context)
    {
        _context = context;
    }

    private TicketResponseDto MapToResponse(Ticket ticket)
    {
        return new TicketResponseDto
        {
            Id = ticket.Id,
            Title = ticket.Title,
            Description = ticket.Description,
            Status = ticket.Status,
            Priority = ticket.Priority,
            OpenDate = ticket.OpenDate
        };
    }

    public async Task<List<TicketResponseDto>> GetTickets(TicketStatus? status,TicketPriority? priority)
    {
        var query = _context.Tickets.AsNoTracking().AsQueryable();
        if(status.HasValue){
            query=query.Where(t=>t.Status==status.Value);
        }
        if(priority.HasValue){
            query=query.Where(t=>t.Priority==priority.Value);
        }
        var tickets = await query.OrderByDescending(t => t.OpenDate).ToListAsync();
        var response = tickets.Select(MapToResponse).ToList();
        return response;
    }

    public async Task<TicketResponseDto?> GetTicketById(int id)
    {
        var ticket = await _context.Tickets.AsNoTracking().FirstOrDefaultAsync(t => t.Id == id);

        if (ticket == null)
        {
            return null;
        }
        return MapToResponse(ticket);
    }

    public async Task<TicketResponseDto> CreateTicket(CreateTicketDto  dto)
    {
        var newTicket=new Ticket
        {
            Title = dto.Title,
            Description = dto.Description,
            Priority = dto.Priority,
            Status = TicketStatus.Open,
            OpenDate = DateTime.Now
        };

        _context.Tickets.Add(newTicket);
        await _context.SaveChangesAsync();

        return MapToResponse(newTicket);
    }

    public async Task<TicketResponseDto?> UpdateStatus(int id,UpdateTicketStatusDto dto){
        var ticket = await _context.Tickets.FindAsync(id);
        if (ticket == null)
        {
            return null;
        }
        ticket.Status=dto.Status;
        await _context.SaveChangesAsync();
        return MapToResponse(ticket);
    }

    public async Task<bool> DeleteTicket(int id){
        var ticket = await _context.Tickets.FindAsync(id);
        if (ticket == null)
        {
            return false;
        }
        _context.Tickets.Remove(ticket);
        await _context.SaveChangesAsync();
        return true;
    }

}