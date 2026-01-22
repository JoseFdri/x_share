"use client";

import {
  Box,
  Text,
  Flex,
  Button,
  IconButton,
  AlertDialog,
} from "@radix-ui/themes";
import type { FileMetadata } from "@/hooks/useSharedContent";

interface FileListProps {
  files: FileMetadata[];
  onDownload: (id: string, filename: string) => void;
  onDelete: (id: string) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(dateString));
}

export function FileList({ files, onDownload, onDelete }: FileListProps) {
  if (files.length === 0) {
    return (
      <Box>
        <Text as="label" size="2" weight="medium" mb="2">
          Shared Files
        </Text>
        <Box className="mt-2 rounded-lg border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <Text size="2" color="gray" align="center">
            No files shared yet
          </Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <Text as="label" size="2" weight="medium" mb="2">
        Shared Files ({files.length})
      </Text>
      <Box className="mt-2 space-y-2">
        {files.map((file) => (
          <Flex
            key={file.id}
            align="center"
            justify="between"
            className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <Box className="min-w-0 flex-1">
              <Text as="p" size="2" weight="medium" className="truncate">
                {file.name}
              </Text>
              <Flex gap="3" mt="1">
                <Text size="1" color="gray">
                  {formatFileSize(file.size)}
                </Text>
                <Text size="1" color="gray">
                  {formatDate(file.uploadedAt)}
                </Text>
              </Flex>
            </Box>
            <Flex gap="2" ml="3">
              <Button
                size="1"
                variant="soft"
                onClick={() => onDownload(file.id, file.name)}
              >
                Download
              </Button>
              <AlertDialog.Root>
                <AlertDialog.Trigger>
                  <IconButton
                    size="1"
                    variant="soft"
                    color="red"
                    aria-label={`Delete ${file.name}`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 6h18" />
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    </svg>
                  </IconButton>
                </AlertDialog.Trigger>
                <AlertDialog.Content maxWidth="450px">
                  <AlertDialog.Title>Delete File</AlertDialog.Title>
                  <AlertDialog.Description size="2">
                    Are you sure you want to delete "{file.name}"? This action
                    cannot be undone.
                  </AlertDialog.Description>
                  <Flex gap="3" mt="4" justify="end">
                    <AlertDialog.Cancel>
                      <Button variant="soft" color="gray">
                        Cancel
                      </Button>
                    </AlertDialog.Cancel>
                    <AlertDialog.Action>
                      <Button
                        variant="solid"
                        color="red"
                        onClick={() => onDelete(file.id)}
                      >
                        Delete
                      </Button>
                    </AlertDialog.Action>
                  </Flex>
                </AlertDialog.Content>
              </AlertDialog.Root>
            </Flex>
          </Flex>
        ))}
      </Box>
    </Box>
  );
}
