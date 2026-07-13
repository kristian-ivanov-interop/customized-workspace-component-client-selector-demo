import { Client, Fdc3ContactContext } from "../data/types";

export function toFdc3Contact(client: Client): Fdc3ContactContext {
    return {
        type: "fdc3.contact",
        id: { FDS_ID: client.id },
        name: client.name,
        email: client.email,
    };
}

export function clientFromContext(context: unknown): Client | null {
    if (!context || typeof context !== "object") {
        return null;
    }

    const value = context as Partial<Fdc3ContactContext>;
    if (value.type !== "fdc3.contact" || !value.name) {
        return null;
    }

    const id = value.id?.FDS_ID;
    if (!id) {
        return null;
    }

    return {
        id,
        name: value.name,
        email: value.email ?? "",
        segment: "",
    };
}
