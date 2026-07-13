import { useEffect, useRef, useState } from "react";
import { Client } from "../data/types";
import { listClients, searchClients } from "../services/clientSearch";
import { openClientInNewTab, setWorkspaceClient } from "../services/workspaceActions";
import { useWorkspaceClient } from "../hooks/useWorkspaceClient";
import { ClientList } from "./ClientList";
import { SelectedClientCard } from "./SelectedClientCard";

import type { IOConnectWorkspaces } from "@interopio/workspaces-api";
import type { WorkspaceIo } from "../services/sharedClientContext";

interface ClientSearchBarProps {
    workspaceId: string;
    io?: WorkspaceIo & {
        workspaces: IOConnectWorkspaces.API;
    };
}

export function ClientSearchBar({ workspaceId, io }: ClientSearchBarProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const { selectedClient, setSelectedClient } = useWorkspaceClient(io, workspaceId);
    const [query, setQuery] = useState("");
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isChanging, setIsChanging] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const showSelectedCard = selectedClient !== null && !isChanging;

    useEffect(() => {
        if (!isChanging) {
            return;
        }

        inputRef.current?.focus();
    }, [isChanging]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        let cancelled = false;
        const trimmedQuery = query.trim();

        const load = async () => {
            setIsLoading(true);

            try {
                const results = trimmedQuery
                    ? await searchClients(trimmedQuery)
                    : await listClients();

                if (!cancelled) {
                    setClients(results);
                }
            } catch (error) {
                console.error(error);
                if (!cancelled) {
                    setClients([]);
                }
            } finally {
                if (!cancelled) {
                    setIsLoading(false);
                }
            }
        };

        const timeoutId = window.setTimeout(load, trimmedQuery ? 200 : 0);

        return () => {
            cancelled = true;
            window.clearTimeout(timeoutId);
        };
    }, [query, isOpen]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (!containerRef.current?.contains(event.target as Node)) {
                if (isChanging && selectedClient) {
                    setIsChanging(false);
                    setQuery("");
                    setClients([]);
                }
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isChanging, selectedClient]);

    const handleSetContext = async (client: Client) => {
        if (!io) {
            console.error("ClientSearchBar: cannot set context, IOConnect instance is unavailable");
            return;
        }

        try {
            await setWorkspaceClient(io, workspaceId, client);
            setSelectedClient(client);
            setQuery("");
            setClients([]);
            setIsChanging(false);
            setIsOpen(false);
        } catch (error) {
            console.error("ClientSearchBar: failed to set workspace client", error);
        }
    };

    const handleOpenNewTab = async (client: Client) => {
        if (!io) {
            console.error("ClientSearchBar: cannot open new tab, IOConnect instance is unavailable");
            return;
        }

        try {
            await openClientInNewTab(io, workspaceId, client);
        } catch (error) {
            console.error("ClientSearchBar: failed to open client in new tab", error);
        }
    };

    const handleChangeClient = () => {
        setQuery("");
        setClients([]);
        setIsChanging(true);
        setIsOpen(true);
    };

    if (showSelectedCard) {
        return (
            <div className="client-search relative w-full" ref={containerRef}>
                <SelectedClientCard client={selectedClient} onChange={handleChangeClient} />
            </div>
        );
    }

    return (
        <div className="client-search relative w-full" ref={containerRef}>
            <input
                ref={inputRef}
                type="search"
                className="client-search-input io-input w-full"
                placeholder="Search clients by name, ID, or email"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onFocus={() => setIsOpen(true)}
                role="combobox"
                aria-expanded={isOpen}
                aria-autocomplete="list"
                aria-controls="client-search-results"
            />
            {isOpen ? (
                <div className="client-list-panel" id="client-search-results">
                    <ClientList
                        clients={clients}
                        isLoading={isLoading}
                        query={query}
                        onSetContext={handleSetContext}
                        onOpenNewTab={handleOpenNewTab}
                    />
                </div>
            ) : null}
        </div>
    );
}
