import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import { join } from "path";
import { v7 as uuidv7 } from "uuid";

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Generate file metadata (store will be updated via WebSocket)
  const fileMetadata = {
    id: uuidv7(),
    name: file.name,
    size: file.size,
    mimeType: file.type || "application/octet-stream",
    uploadedAt: new Date(),
  };

  // Save file with UUID as filename
  const uploadsDir = join(process.cwd(), "uploads");
  const filePath = join(uploadsDir, fileMetadata.id);

  await writeFile(filePath, buffer);

  return NextResponse.json({
    success: true,
    file: fileMetadata,
  });
}
