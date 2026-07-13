import { Client } from "./types";

export const MOCK_CLIENTS: Client[] = [
    {
        id: "CLT-001",
        name: "Eleanor Whitmore",
        email: "eleanor.whitmore@example.com",
        segment: "Moderate",
        accountManager: "James Chen",
        portfolio: ["AAPL.O", "MSFT.O", "GOOGL.O", "JPM.N"],
    },
    {
        id: "CLT-002",
        name: "Marcus von Berg",
        email: "marcus.vonberg@example.com",
        segment: "Conservative",
        accountManager: "Sarah Okonkwo",
        portfolio: ["BARC.L", "HSBA.L", "BP.L", "GSK.L"],
    },
    {
        id: "CLT-003",
        name: "Priya Sharma",
        email: "priya.sharma@example.com",
        segment: "Aggressive",
        accountManager: "James Chen",
        portfolio: ["NVDA.O", "TSLA.O", "AMZN.O", "META.O"],
    },
    {
        id: "CLT-004",
        name: "Robert & Linda Hayes",
        email: "hayes.family@example.com",
        segment: "Moderate",
        accountManager: "Sarah Okonkwo",
        portfolio: ["VOD.L", "ULVR.L", "AAPL.O", "MSFT.O"],
    },
    {
        id: "CLT-005",
        name: "Tanaka Family Trust",
        email: "tanaka.trust@example.com",
        segment: "Conservative",
        accountManager: "James Chen",
        portfolio: ["7203.T", "6758.T", "BARC.L", "JPM.N"],
    },
];
