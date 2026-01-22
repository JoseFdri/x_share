"use client";

import { Box, Text, Badge, Flex, Code } from "@radix-ui/themes";

interface ConnectionInfoProps {
  isConnected: boolean;
}

export function ConnectionInfo({ isConnected }: ConnectionInfoProps) {
  const serverUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  return (
    <Box className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <Flex justify="between" align="center" gap="4">
        <Box>
          <Text as="p" size="2" color="gray" mb="1">
            Share this URL with devices on your network:
          </Text>
          <Code size="3" variant="ghost">
            {serverUrl}
          </Code>
        </Box>
        <Badge color={isConnected ? "green" : "red"} variant="soft" size="2">
          {isConnected ? "Connected" : "Disconnected"}
        </Badge>
      </Flex>
    </Box>
  );
}
