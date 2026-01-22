import { NextResponse } from "next/server";
import { unlink } from "fs/promises";
import { join } from "path";
import { store } from "@/lib/store";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const fileMetadata = store.getFile(id);

  if (!fileMetadata) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  // Remove from store
  store.removeFile(id);

  // Delete file from disk
  const filePath = join(process.cwd(), "uploads", id);
  try {
    await unlink(filePath);
  } catch {
    // File may already be deleted, continue anyway
  }

  return NextResponse.json({ success: true });
}
