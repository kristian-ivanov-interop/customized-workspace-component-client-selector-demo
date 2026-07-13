import type { IOConnectWorkspaces } from "@interopio/workspaces-api";

type LayoutChild = IOConnectWorkspaces.RowLayoutItem
    | IOConnectWorkspaces.ColumnLayoutItem
    | IOConnectWorkspaces.GroupLayoutItem
    | IOConnectWorkspaces.WindowLayoutItem;

function layoutChildToDefinition(child: LayoutChild): NonNullable<IOConnectWorkspaces.WorkspaceDefinition["children"]>[number] {
    if (child.type === "window") {
        return {
            type: "window",
            appName: child.config.appName,
            context: child.config.context,
        };
    }

    return {
        type: child.type,
        children: child.children?.map((item) => layoutChildToDefinition(item as LayoutChild)),
        config: child.config,
    };
}

export function snapshotToDefinition(snapshot: IOConnectWorkspaces.WorkspaceSnapshot): IOConnectWorkspaces.WorkspaceDefinition {
    return {
        children: snapshot.children?.map(layoutChildToDefinition) ?? [],
        config: {
            showCloseButton: false,
            showSaveButton: false,
            allowWorkspaceTabReorder: false,
            allowWorkspaceTabExtract: false,
            ...snapshot.config,
        },
    };
}
