"use client";

import { useState, useCallback, useRef } from "react";
import { Box, Text, Flex } from "@radix-ui/themes";

interface DropZoneProps {
  onFileSelect: (file: File) => void;
  isUploading: boolean;
}

export function DropZone({ onFileSelect, isUploading }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        onFileSelect(files[0]);
      }
    },
    [onFileSelect]
  );

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInputRef.current?.click();
      }
    },
    []
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        onFileSelect(files[0]);
      }
      // Reset input
      e.target.value = "";
    },
    [onFileSelect]
  );

  return (
    <Box>
      <Text as="label" size="2" weight="medium" mb="2">
        Upload Files
      </Text>
      <Flex
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        align="center"
        justify="center"
        className={`mt-2 cursor-pointer rounded-lg border-2 border-dashed p-8 transition-[border-color,background-color] duration-150 ${
          isDragging
            ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
            : "border-zinc-300 hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-600"
        } ${isUploading ? "pointer-events-none opacity-50" : ""}`}
        aria-label="Upload file drop zone"
      >
        <Text size="2" color="gray" align="center">
          {isUploading ? (
            "Uploading\u2026"
          ) : (
            <>
              Drag & drop a file here, or <Text color="blue">browse</Text>
            </>
          )}
        </Text>
      </Flex>
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
      />
    </Box>
  );
}
