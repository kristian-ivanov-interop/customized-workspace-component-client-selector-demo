import { Client } from "../data/types";
import { ClientSearchResult } from "./ClientSearchResult";

interface ClientListProps {
    clients: Client[];
    isLoading: boolean;
    query?: string;
    onSetContext: (client: Client) => void;
    onOpenNewTab: (client: Client) => void;
}

export function ClientList({ clients, isLoading, query, onSetContext, onOpenNewTab }: ClientListProps) {
    if (isLoading) {
        return <div className="client-list-empty">Searching clients...</div>;
    }

    if (clients.length === 0) {
        return (
            <div className="client-list-empty">
                {query?.trim() ? "No clients found" : "No clients available"}
            </div>
        );
    }

    return (
        <ul className="client-list m-0 flex list-none flex-col gap-0.5" role="listbox">
            {clients.map((client) => (
                <ClientSearchResult
                    key={client.id}
                    client={client}
                    onSetContext={onSetContext}
                    onOpenNewTab={onOpenNewTab}
                />
            ))}
        </ul>
    );
}
