import { Client } from "../data/types";

interface ClientSearchResultProps {
    client: Client;
    onSetContext: (client: Client) => void;
    onOpenNewTab: (client: Client) => void;
}

export function ClientSearchResult({ client, onSetContext, onOpenNewTab }: ClientSearchResultProps) {
    return (
        <li className="client-search-result flex items-center justify-between gap-4 rounded-[var(--base-radius-default)] px-3 py-2.5">
            <div className="flex min-w-0 flex-col gap-0.5">
                <span className="truncate text-[13px] font-semibold text-[var(--text-states-active)]">
                    {client.name}
                </span>
                <span className="truncate text-xs text-[var(--text-inactive-tertiary)]">
                    {client.id} · {client.segment}
                </span>
            </div>
            <div className="flex shrink-0 gap-2">
                <button
                    type="button"
                    className="io-btn io-btn-primary client-search-action-btn"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => onSetContext(client)}
                >
                    Select
                </button>
                <button
                    type="button"
                    className="io-btn io-btn-outline client-search-action-btn"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => onOpenNewTab(client)}
                >
                    Open in new tab
                </button>
            </div>
        </li>
    );
}
