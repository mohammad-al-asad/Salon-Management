import { Signer, Waiver, Client } from "./types";

export const initialSigners: Signer[] = [
    {
        id: "1",
        type: "Pre-signed",
        category: "Owner",
        name: "",
        isDrawing: true,
        signature: null,
    },
    {
        id: "2",
        type: "Pre-signed",
        category: "Owner",
        name: "sdsdsd",
        isDrawing: false,
        signature: null,
    },
    {
        id: "3",
        type: "Recipient",
        category: "Owner",
        name: "",
        isDrawing: false,
        signature: null,
    },
    {
        id: "4",
        type: "Recipient",
        category: "Owner",
        name: "",
        isDrawing: false,
        signature: null,
    }
];

export const mockClients: Client[] = [
  { id: "1", name: "Maria Rodriguez", email: "maria@beautywellness.com", avatar: "https://i.pravatar.cc/150?u=1" },
  { id: "2", name: "Maria Rodriguez", email: "maria@beautywellness.com", avatar: "https://i.pravatar.cc/150?u=2" },
  { id: "3", name: "Maria Rodriguez", email: "maria@beautywellness.com", avatar: "https://i.pravatar.cc/150?u=3" },
  { id: "4", name: "Maria Rodriguez", email: "maria@beautywellness.com", avatar: "https://i.pravatar.cc/150?u=4" },
];

export const MOCK_WAIVERS: Waiver[] = [
  ...Array.from({ length: 8 }).map((_, i) => ({
    id: `template-${i + 1}`,
    name: `Waiver Template ${i + 1}`,
    signers: 2,
    signedCount: `${(i * 13) % 50 + 5} times`,
    lastUpdate: "1h ago",
    type: "template" as const,
  })),
  ...Array.from({ length: 12 }).map((_, i) => ({
    id: `signed-${i + 1}`,
    name: `Signed Waiver ${i + 1}`,
    signers: 1,
    signedCount: "1 time",
    lastUpdate: "2h ago",
    type: "signed" as const,
    signedBy: mockClients[i % mockClients.length].name,
    dateSigned: "Oct 24, 2024",
  }))
];
