import { NextResponse } from "next/server";
import { networkInterfaces } from "os";

function getPrivateIP(): string | null {
  const nets = networkInterfaces();

  for (const name of Object.keys(nets)) {
    const netGroup = nets[name];
    if (!netGroup) continue;

    for (const net of netGroup) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }

  return null;
}

export async function GET() {
  const ip = getPrivateIP();

  if (!ip) {
    return NextResponse.json(
      { error: "Could not determine private IP" },
      { status: 500 }
    );
  }

  return NextResponse.json({ ip });
}
