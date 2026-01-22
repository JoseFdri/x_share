"use client";

import { Box, Text, Badge, Flex, Code } from "@radix-ui/themes";

interface ConnectionInfoProps {
  isConnected: boolean;
}

export function ConnectionInfo({ isConnected }: ConnectionInfoProps) {
  const serverUrl =
    typeof window !== "undefined" ? window.location.origin : "";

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
        <Badge
          color={isConnected ? "green" : "red"}
          variant="soft"
          size="2"
          radius="full"
        >
          {isConnected ? "Connected" : "Disconnected"}
        </Badge>
      </Flex>
    </Box>
  );
}
