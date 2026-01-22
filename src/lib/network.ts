import { networkInterfaces } from "os";

export interface NetworkAddress {
  name: string;
  address: string;
}

export function getLocalIPAddresses(): NetworkAddress[] {
  const interfaces = networkInterfaces();
  const addresses: NetworkAddress[] = [];

  for (const [name, nets] of Object.entries(interfaces)) {
    if (!nets) continue;

    for (const net of nets) {
      // Skip internal and non-IPv4 addresses
      if (net.internal || net.family !== "IPv4") continue;

      addresses.push({
        name,
        address: net.address,
      });
    }
  }

  return addresses;
}

export function getPrimaryLocalIP(): string | null {
  const addresses = getLocalIPAddresses();

  // Prefer common interface names
  const preferred = ["en0", "eth0", "wlan0", "Wi-Fi", "Ethernet"];

  for (const name of preferred) {
    const match = addresses.find((a) => a.name === name);
    if (match) return match.address;
  }

  // Fall back to first available
  return addresses[0]?.address ?? null;
}
