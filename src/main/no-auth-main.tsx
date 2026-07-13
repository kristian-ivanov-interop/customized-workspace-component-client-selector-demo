import { IOConnectHome, IOConnectHomeConfig } from "@interopio/home-ui-react";
import { getIOConfig } from "../common/getIOConfig";
import { workspacesConfig } from "../workspace/workspaceConfig";
import { useMemo } from "react";

export const NoAuthMain = () => {
    const ioConnectHomeConfig: IOConnectHomeConfig = useMemo(
        () => ({
            getIOConnectConfig: getIOConfig,
            workspaces: workspacesConfig,
        }),
        []
    );

    return <IOConnectHome config={ioConnectHomeConfig} />;
};
