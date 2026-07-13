import {
    ClientSearchHeader,
    HiddenAddWorkspace,
    HiddenWorkspaceTab,
} from "./components/ClientSearchHeader";
import type { IOConnectHomeConfig } from "@interopio/home-ui-react";

export const workspacesConfig: IOConnectHomeConfig["workspaces"] = {
    components: {
        header: {
            LogoComponent: ClientSearchHeader,
            WorkspaceTabComponent: HiddenWorkspaceTab,
            AddWorkspaceComponent: HiddenAddWorkspace,
        },
    },
};
