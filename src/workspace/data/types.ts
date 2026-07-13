export interface Client {
    id: string;
    name: string;
    email: string;
    segment: string;
    accountManager?: string;
    portfolio?: string[];
}

export interface Fdc3ContactContext {
    type: "fdc3.contact";
    id: {
        FDS_ID: string;
    };
    name: string;
    email?: string;
}
