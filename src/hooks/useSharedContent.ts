"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useWebSocket, type WSMessage } from "./useWebSocket";

export interface FileMetadata {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  uploadedAt: string;
}

export interface SharedState {
  text: string;
  files: FileMetadata[];
}

interface UseSharedContentOptions {
  initialState?: SharedState;
  debounceMs?: number;
}

export function useSharedContent(options: UseSharedContentOptions = {}) {
  const { initialState, debounceMs = 300 } = options;

  const [text, setText] = useState(initialState?.text ?? "");
  const [files, setFiles] = useState<FileMetadata[]>(initialState?.files ?? []);
  const [isUploading, setIsUploading] = useState(false);
  const [clientCount, setClientCount] = useState(0);

  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const lastSyncedTextRef = useRef(text);

  const handleMessage = useCallback((message: WSMessage) => {
    if (message.type === "state") {
      const state = message.data as SharedState;
      setText(state.text);
      lastSyncedTextRef.current = state.text;
      setFiles(state.files);
    } else if (message.type === "client-count") {
      setClientCount(message.data as number);
    }
  }, []);

  const { isConnected, connectionError, send } = useWebSocket({ onMessage: handleMessage });

  // Fetch initial state on mount
  useEffect(() => {
    fetch("/api/shared")
      .then((res) => res.json())
      .then((data: SharedState) => {
        setText(data.text);
        lastSyncedTextRef.current = data.text;
        setFiles(data.files);
      })
      .catch(console.error);
  }, []);

  const updateText = useCallback(
    (newText: string) => {
      setText(newText);

      // Debounce WebSocket sends
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        if (newText !== lastSyncedTextRef.current) {
          send({ type: "text", data: newText });
          lastSyncedTextRef.current = newText;
        }
      }, debounceMs);
    },
    [debounceMs, send]
  );

  const uploadFile = useCallback(async (file: File) => {
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();
      const uploadedFile = data.file as FileMetadata;

      // Notify server via WebSocket to broadcast to all clients
      send({ type: "file-added", data: uploadedFile });

      // Update local state
      setFiles((prev) => [...prev, uploadedFile]);

      return uploadedFile;
    } finally {
      setIsUploading(false);
    }
  }, [send]);

  const deleteFile = useCallback(async (id: string) => {
    // Optimistically remove from UI
    setFiles((prev) => prev.filter((file) => file.id !== id));

    const response = await fetch(`/api/files/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      // Refetch state if delete failed
      const stateRes = await fetch("/api/shared");
      const data: SharedState = await stateRes.json();
      setFiles(data.files);
      throw new Error("Delete failed");
    }

    // Notify server via WebSocket to broadcast to all clients
    send({ type: "file-deleted", data: id });
  }, [send]);

  const downloadFile = useCallback((id: string, filename: string) => {
    const link = document.createElement("a");
    link.href = `/api/download/${id}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return {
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
  };
}
