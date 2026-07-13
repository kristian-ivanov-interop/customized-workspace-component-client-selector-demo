import { MOCK_CLIENTS } from "../data/mockClients";
import { Client } from "../data/types";

export async function listClients(): Promise<Client[]> {
    await new Promise((resolve) => setTimeout(resolve, 80));
    return MOCK_CLIENTS;
}

export async function searchClients(query: string): Promise<Client[]> {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
        return [];
    }

    await new Promise((resolve) => setTimeout(resolve, 120));

    return MOCK_CLIENTS.filter((client) => {
        return (
            client.name.toLowerCase().includes(normalized) ||
            client.id.toLowerCase().includes(normalized) ||
            client.email.toLowerCase().includes(normalized)
        );
    });
}
