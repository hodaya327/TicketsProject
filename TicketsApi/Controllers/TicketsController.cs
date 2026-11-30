using Microsoft.AspNetCore.Mvc;
[ApiController]
[Route("api/[controller]")]
public class TicketsController : ControllerBase
{
    private readonly ITicketService _ticketService;
    public TicketsController(ITicketService ticketService)
    {
        _ticketService = ticketService;
    }

    [HttpGet]
    public async Task<IActionResult> GetTickets( 
    [FromQuery] TicketStatus? status,
    [FromQuery] TicketPriority? priority)
    {
        var tickets =await _ticketService.GetTickets(status,priority);
        return Ok(tickets);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetTicketById(int id)
    {
        var ticket =await _ticketService.GetTicketById(id);
        if (ticket == null)
        {
            return NotFound();
        }
        return Ok(ticket);
    }

    [HttpPost]
    public async Task<IActionResult> CreateTicket(CreateTicketDto dto)
    {
        
        var ticket=await _ticketService.CreateTicket(dto);
        return CreatedAtAction(nameof(GetTicketById), new { id = ticket.Id }, ticket); 
    }

    [HttpPatch("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, UpdateTicketStatusDto dto){
        var ticket =await _ticketService.UpdateStatus(id,dto);
        if (ticket == null)
        {
            return NotFound();
        }
        return Ok(ticket);

    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTicket(int id){

        var isDeleted = await _ticketService.DeleteTicket(id);

        if (!isDeleted)
        {
            return NotFound();
        }
        return NoContent();
    }



}