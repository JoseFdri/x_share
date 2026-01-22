import { v7 as uuidv7 } from "uuid";

export interface FileMetadata {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  uploadedAt: Date;
}

export interface SharedState {
  text: string;
  files: FileMetadata[];
}

class Store {
  private state: SharedState = {
    text: "",
    files: [],
  };

  private listeners: Set<() => void> = new Set();

  getState(): SharedState {
    return { ...this.state, files: [...this.state.files] };
  }

  getText(): string {
    return this.state.text;
  }

  setText(text: string): void {
    this.state.text = text;
    this.notify();
  }

  getFiles(): FileMetadata[] {
    return [...this.state.files];
  }

  getFile(id: string): FileMetadata | undefined {
    return this.state.files.find((f) => f.id === id);
  }

  addFile(file: Omit<FileMetadata, "id" | "uploadedAt">): FileMetadata {
    const newFile: FileMetadata = {
      ...file,
      id: uuidv7(),
      uploadedAt: new Date(),
    };
    this.state.files.push(newFile);
    this.notify();
    return newFile;
  }

  addFileFromMetadata(file: FileMetadata): void {
    // Avoid duplicates
    if (!this.state.files.some((f) => f.id === file.id)) {
      this.state.files.push(file);
      this.notify();
    }
  }

  removeFile(id: string): boolean {
    const index = this.state.files.findIndex((f) => f.id === id);
    if (index !== -1) {
      this.state.files.splice(index, 1);
      this.notify();
      return true;
    }
    return false;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }
}

// Use globalThis to ensure the same store instance across all module contexts
// This is necessary because Next.js API routes run in a separate context from the custom server
const globalStore = globalThis as typeof globalThis & { __xshare_store?: Store };

if (!globalStore.__xshare_store) {
  globalStore.__xshare_store = new Store();
}

export const store = globalStore.__xshare_store;
