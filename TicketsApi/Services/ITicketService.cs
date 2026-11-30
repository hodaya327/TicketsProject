using System;

public interface ITicketService
{
    Task<TicketResponseDto> CreateTicket(CreateTicketDto dto);
    Task<List<TicketResponseDto>> GetTickets(TicketStatus? status,TicketPriority? priority);
    Task<TicketResponseDto?> GetTicketById(int id);
    Task<TicketResponseDto?> UpdateStatus(int id,UpdateTicketStatusDto dto);
    Task<bool> DeleteTicket(int id);
}