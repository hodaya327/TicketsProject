const API_URL = import.meta.env.VITE_API_URL;

async function request(url, options) {
    let response;
    try {
        response = await fetch(url, options);
    } catch {
        throw new Error("Could not connect to the server. Please try again later.");
    }

    if (!response.ok) {
        throw new Error("Something went wrong. Please try again.");
    }

    return response.status === 204 ? null : response.json();
}

export function getTickets(status, priority) {
    const params = new URLSearchParams();
    if (status) params.append("status", status);
    if (priority) params.append("priority", priority);

    const queryString = params.toString();
    return request(queryString ? `${API_URL}?${queryString}` : API_URL);
}

export function createTicket(ticketData) {
    return request(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticketData)
    });
}

export function updateTicketStatus(id, status) {
    return request(`${API_URL}/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
    });
}

export function deleteTicket(id) {
    return request(`${API_URL}/${id}`, { method: "DELETE" });
}