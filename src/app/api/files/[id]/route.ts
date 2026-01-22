import { NextResponse } from "next/server";
import { unlink, access } from "fs/promises";
import { join } from "path";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const filePath = join(process.cwd(), "uploads", id);

  // Check if file exists on disk
  try {
    await access(filePath);
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  // Delete file from disk (store will be updated via WebSocket)
  try {
    await unlink(filePath);
  } catch {
    return NextResponse.json({ error: "Failed to delete file" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
