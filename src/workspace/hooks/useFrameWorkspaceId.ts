import { useEffect, useState } from "react";
import type { IOConnectWorkspaces } from "@interopio/workspaces-api";

export function useFrameWorkspaceId(
    io: { workspaces: IOConnectWorkspaces.API } | undefined,
    frameId: string
): string | undefined {
    const [workspaceId, setWorkspaceId] = useState<string | undefined>();

    useEffect(() => {
        if (!io || !frameId) {
            return;
        }

        let cancelled = false;
        let unsubOpened: (() => void) | undefined;

        const resolveFromFrame = async (): Promise<boolean> => {
            try {
                const frame = await io.workspaces.getFrame((candidate) => candidate.id === frameId);
                const workspaces = await frame.workspaces();
                if (!cancelled && workspaces.length > 0) {
                    setWorkspaceId(workspaces[0].id);
                    return true;
                }
            } catch {
                // Frame may not be ready yet.
            }

            return false;
        };

        const load = async () => {
            if (await resolveFromFrame()) {
                return;
            }

            unsubOpened = await io.workspaces.onWorkspaceOpened(async () => {
                if (cancelled) {
                    return;
                }

                if (await resolveFromFrame()) {
                    unsubOpened?.();
                    unsubOpened = undefined;
                }
            });
        };

        load().catch(console.error);

        return () => {
            cancelled = true;
            unsubOpened?.();
        };
    }, [io, frameId]);

    return workspaceId;
}
