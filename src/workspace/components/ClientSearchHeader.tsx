import { useContext } from "react";
import { IOConnectContext } from "@interopio/react-hooks";
import type { IOConnectWorkspaces } from "@interopio/workspaces-api";
import { ClientSearchBar } from "./ClientSearchBar";
import { useFrameWorkspaceId } from "../hooks/useFrameWorkspaceId";
import type { WorkspaceIo } from "../services/sharedClientContext";

interface ClientSearchHeaderProps {
    frameId: string;
    io?: unknown;
}

export function ClientSearchHeader({ frameId, io: ioProp }: ClientSearchHeaderProps) {
    const ioFromContext = useContext(IOConnectContext);
    const io = (ioProp ?? ioFromContext ?? (window as { io?: unknown }).io) as
        | (WorkspaceIo & { workspaces: IOConnectWorkspaces.API })
        | undefined;

    const workspaceId = useFrameWorkspaceId(io, frameId);

    return (
        <div className="client-search-header flex h-full w-full items-center gap-[var(--client-search-header-gap)]">
            {workspaceId ? <ClientSearchBar workspaceId={workspaceId} io={io} /> : null}
        </div>
    );
}

export function HiddenWorkspaceTab() {
    return null;
}

export function HiddenAddWorkspace() {
    return null;
}
