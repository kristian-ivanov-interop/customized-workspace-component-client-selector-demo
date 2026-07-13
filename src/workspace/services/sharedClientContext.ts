import { Client } from "../data/types";

export const WM_CLIENT_CONTEXT = "wm.client";

export interface WmClientContext {
    clientId: string;
    clientName: string;
    accountManager: string;
    portfolio: string[];
}

export type WorkspaceIo = {
    contexts: {
        update(name: string, data: unknown): Promise<void>;
    };
};

export function toWmClientContext(client: Client): WmClientContext {
    return {
        clientId: client.id,
        clientName: client.name,
        accountManager: client.accountManager ?? "",
        portfolio: client.portfolio ?? [],
    };
}

export async function publishSharedClientContext(
    io: WorkspaceIo,
    client: Client
): Promise<void> {
    await io.contexts.update(WM_CLIENT_CONTEXT, toWmClientContext(client));
}
