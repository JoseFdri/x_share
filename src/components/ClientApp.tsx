"use client";

import { Box, Flex, Heading } from "@radix-ui/themes";
import { useSharedContent } from "@/hooks/useSharedContent";
import { ConnectionInfo } from "./ConnectionInfo";
import { TextArea } from "./TextArea";
import { DropZone } from "./DropZone";
import { FileList } from "./FileList";

export function ClientApp() {
  const {
    text,
    files,
    isConnected,
    isUploading,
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
    <Box className="min-h-screen bg-white dark:bg-zinc-950">
      <Box className="mx-auto max-w-2xl px-4 py-8">
        <Flex direction="column" gap="6">
          <Box className="text-center">
            <Heading size="7" weight="bold" className="text-balance">
              X Share
            </Heading>
            <Box mt="2">
              <p className="text-zinc-600 dark:text-zinc-400">
                Share files and text across devices on your local network
              </p>
            </Box>
          </Box>

          <ConnectionInfo isConnected={isConnected} />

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
