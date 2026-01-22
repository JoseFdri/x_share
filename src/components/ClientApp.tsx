"use client";

import { useEffect, useState } from "react";
import { Box, Flex, Heading, Callout, Badge } from "@radix-ui/themes";
import { useSharedContent } from "@/hooks/useSharedContent";
import { ConnectionInfo } from "./ConnectionInfo";
import { TextArea } from "./TextArea";
import { DropZone } from "./DropZone";
import { FileList } from "./FileList";

export function ClientApp() {
  const [isHost, setIsHost] = useState(false);

  useEffect(() => {
    const hostname = window.location.hostname;
    setIsHost(hostname === "localhost" || hostname === "127.0.0.1");
  }, []);

  const {
    text,
    files,
    isConnected,
    connectionError,
    isUploading,
    clientCount,
    updateText,
    uploadFile,
    deleteFile,
    downloadFile,
  } = useSharedContent();

  const handleFileSelect = async (file: File) => {
    try {
      await uploadFile(file);
    } catch (error) {
      console.error("Failed to upload file:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteFile(id);
    } catch (error) {
      console.error("Failed to delete file:", error);
    }
  };

  return (
    <Box className="min-h-screen bg-[var(--background)]">
      <Box className="mx-auto max-w-2xl px-4 py-12">
        <Flex direction="column" gap="6">
          <Box className="text-center mb-4">
            <Heading
              size="8"
              weight="bold"
              className="text-balance bg-gradient-to-r from-[var(--accent)] to-[#a78bfa] bg-clip-text text-transparent"
            >
              X Share
            </Heading>
            <Box mt="3">
              <p className="text-[var(--muted)]">
                Share files and text across devices on your local network
              </p>
            </Box>
          </Box>

          {connectionError && (
            <Callout.Root color="red" size="2">
              <Callout.Text>
                {connectionError}. Retrying...
              </Callout.Text>
            </Callout.Root>
          )}

          {isHost ? (
            <ConnectionInfo isConnected={isConnected} clientCount={clientCount} />
          ) : (
            isConnected && (
              <Flex justify="center">
                <Badge color="green" variant="soft" size="2" radius="full">
                  Connected to host
                </Badge>
              </Flex>
            )
          )}

          <TextArea value={text} onChange={updateText} />

          <DropZone onFileSelect={handleFileSelect} isUploading={isUploading} />

          <FileList
            files={files}
            onDownload={downloadFile}
            onDelete={handleDelete}
          />
        </Flex>
      </Box>
    </Box>
  );
}
