import { Client } from "../data/types";

interface SelectedClientCardProps {
    client: Client;
    onChange: () => void;
}

export function SelectedClientCard({ client, onChange }: SelectedClientCardProps) {
    return (
        <div className="selected-client-card flex h-full w-full items-center justify-between rounded-[var(--input-border-radius)] border border-[var(--base-form-border-default)] bg-[var(--input-background)]">
            <div className="flex min-w-0 flex-col gap-0.5">
                <span className="truncate text-[13px] font-semibold leading-tight text-[var(--text-states-active)]">
                    {client.name}
                </span>
                <span className="truncate text-xs leading-tight text-[var(--text-inactive-tertiary)]">
                    {client.id} · {client.segment}
                    {client.email ? ` · ${client.email}` : ""}
                </span>
            </div>
            <button
                type="button"
                className="io-btn io-btn-outline selected-client-change-btn shrink-0"
                onClick={onChange}
            >
                Change
            </button>
        </div>
    );
}
