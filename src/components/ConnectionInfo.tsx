"use client";

import { useEffect, useState } from "react";
import { Box, Text, Badge, Flex, Code } from "@radix-ui/themes";

interface ConnectionInfoProps {
  isConnected: boolean;
  clientCount: number;
}

export function ConnectionInfo({ isConnected, clientCount }: ConnectionInfoProps) {
  const [serverUrl, setServerUrl] = useState("");

  useEffect(() => {
    async function fetchNetworkIP() {
      try {
        const res = await fetch("/api/network");
        if (res.ok) {
          const data = await res.json();
          const port = window.location.port || "3000";
          const protocol = window.location.protocol;
          setServerUrl(`${protocol}//${data.ip}:${port}`);
        } else {
          setServerUrl(window.location.origin);
        }
      } catch {
        setServerUrl(window.location.origin);
      }
    }

    fetchNetworkIP();
  }, []);

  return (
    <Box className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
      <Flex justify="between" align="center" gap="4">
        <Box>
          <Text as="p" size="2" className="text-[var(--muted)]" mb="2">
            Share this URL with devices on your network
          </Text>
          <Code size="3" variant="ghost" className="font-medium">
            {serverUrl}
          </Code>
        </Box>
        <Flex align="center" gap="2">
          <Badge
            color="blue"
            variant="soft"
            size="2"
            radius="full"
          >
            {clientCount} {clientCount === 1 ? "client" : "clients"}
          </Badge>
          <Badge
            color={isConnected ? "green" : "red"}
            variant="soft"
            size="2"
            radius="full"
          >
            {isConnected ? "Connected" : "Disconnected"}
          </Badge>
        </Flex>
      </Flex>
    </Box>
  );
}
