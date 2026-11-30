
import { useState,useCallback } from "react";

import {
    getTickets,
    createTicket,
    updateTicketStatus,
    deleteTicket
} from "../services/ticketService";

export function useTickets() {

    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // GET
    const fetchTickets = useCallback(async (status, priority) => {
        try {
            setLoading(true);
            setError(null);

            const data = await getTickets(status, priority);
            setTickets(data);
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }, []);

    // POST
    async function addTicket(ticketData) {
        const newTicket = await createTicket(ticketData);
        setTickets(prev => [newTicket, ...prev]);
        return newTicket;
    }

    // PATCH
    async function changeTicketStatus(id, status) {
        try {
            setError(null);

            const updatedTicket = await updateTicketStatus(id, status);

            setTickets(prev =>
                prev.map(ticket =>
                    ticket.id === id ? updatedTicket : ticket
                )
            );

            return updatedTicket;
        }
        catch (err) {
            setError(err.message);
        }
    }

    // DELETE
    async function removeTicket(id) {
        try {
            setError(null);

            await deleteTicket(id);

            setTickets(prev =>
                prev.filter(ticket => ticket.id !== id)
            );
            return true;
        }
        catch (err) {
            setError(err.message);
            return false;
        }
    }
    
    return {
        tickets,
        loading,
        error,
        fetchTickets,
        addTicket,
        changeTicketStatus,
        removeTicket
    };
}
