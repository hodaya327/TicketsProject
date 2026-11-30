
import TicketItem from "./TicketItem";

function TicketList({ tickets, changeTicketStatus, removeTicket }) {
     if (tickets.length === 0) {
        return <p>No Tickets Found</p>;
    }

    return (
        <div>
            {tickets.map(ticket => (
                <TicketItem
                    key={ticket.id}
                    ticket={ticket}
                    changeTicketStatus={changeTicketStatus}
                    removeTicket={removeTicket}
                />
            ))}
        </div>
    );
}

export default TicketList;
