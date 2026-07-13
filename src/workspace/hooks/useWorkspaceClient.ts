import { useEffect, useState } from "react";
import type { IOConnectWorkspaces } from "@interopio/workspaces-api";
import { Client } from "../data/types";
import { clientFromContext } from "../services/fdc3Context";
import { publishSharedClientContext, WorkspaceIo } from "../services/sharedClientContext";

type UseWorkspaceClientIo = WorkspaceIo & {
    workspaces: IOConnectWorkspaces.API;
};

export function useWorkspaceClient(
    io: UseWorkspaceClientIo | undefined,
    workspaceId: string
) {
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);

    useEffect(() => {
        if (!io || !workspaceId) {
            return;
        }

        let cancelled = false;
        let unsubscribeContext: (() => void) | undefined;
        let unsubscribeOpened: (() => void) | undefined;

        const syncClient = async (context: unknown) => {
            const client = clientFromContext(context);
            setSelectedClient(client);

            if (client) {
                await publishSharedClientContext(io, client);
            }
        };

        const bindWorkspace = async () => {
            const workspace = await io.workspaces.getWorkspaceById(workspaceId);
            if (cancelled) {
                return;
            }

            await syncClient(await workspace.getContext());

            unsubscribeContext = await workspace.onContextUpdated((data) => {
                syncClient(data).catch(console.error);
            });
        };

        const load = async () => {
            try {
                await bindWorkspace();
            } catch {
                if (cancelled) {
                    return;
                }

                unsubscribeOpened = await io.workspaces.onWorkspaceOpened(async (workspace) => {
                    if (workspace.id !== workspaceId || cancelled) {
                        return;
                    }

                    unsubscribeOpened?.();
                    unsubscribeOpened = undefined;
                    await bindWorkspace();
                });
            }
        };

        load().catch(console.error);

        return () => {
            cancelled = true;
            unsubscribeContext?.();
            unsubscribeOpened?.();
        };
    }, [io, workspaceId]);

    return { selectedClient, setSelectedClient };
}
