import type { IOConnectWorkspaces } from "@interopio/workspaces-api";
import { Client } from "../data/types";
import { toFdc3Contact } from "./fdc3Context";
import { publishSharedClientContext, WorkspaceIo } from "./sharedClientContext";
import { snapshotToDefinition } from "./snapshotToDefinition";

type WorkspaceActionsIo = WorkspaceIo & {
    workspaces: IOConnectWorkspaces.API;
};

export async function setWorkspaceClient(
    io: WorkspaceActionsIo,
    workspaceId: string,
    client: Client
): Promise<void> {
    const workspace = await io.workspaces.getWorkspaceById(workspaceId);
    await workspace.setContext(toFdc3Contact(client));
    await workspace.setTitle(client.name);
    await publishSharedClientContext(io, client);
}

export async function openClientInNewTab(
    io: WorkspaceActionsIo,
    workspaceId: string,
    client: Client
): Promise<void> {
    const workspace = await io.workspaces.getWorkspaceById(workspaceId);
    const snapshot = await workspace.snapshot();
    const definition = snapshotToDefinition(snapshot);

    const workspaceDefinition: IOConnectWorkspaces.WorkspaceDefinition = {
        ...definition,
        context: toFdc3Contact(client),
        config: {
            ...definition.config,
            showCloseButton: false,
            showSaveButton: false,
            title: client.name,
        },
    };

    // Open the platform in a new browser tab with this client selected.
    //
    // We can't use createWorkspace({ frame: { newFrame: true } }) here: in the
    // browser platform that asks the platform to spawn the new frame window and
    // immediately route createWorkspace into it, but the freshly opened tab
    // hasn't finished booting the workspaces-frame app and registering its
    // T42.Workspaces.Control interop method yet — so the call fails with a
    // Platform->Frame communication error ("Can not find a method matching
    // T42.Workspaces.Control").
    //
    // Instead, create the empty frame first (this resolves only once the new
    // frame is loaded and its control is registered), then initialize it with
    // the workspace definition.
    const frame = await io.workspaces.createEmptyFrame();
    await frame.init({ workspaces: [workspaceDefinition] });
    await publishSharedClientContext(io, client);
}
