import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import { join } from "path";
import { store } from "@/lib/store";

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Add to store to get the UUID
  const fileMetadata = store.addFile({
    name: file.name,
    size: file.size,
    mimeType: file.type || "application/octet-stream",
  });

  // Save file with UUID as filename
  const uploadsDir = join(process.cwd(), "uploads");
  const filePath = join(uploadsDir, fileMetadata.id);

  await writeFile(filePath, buffer);

  return NextResponse.json({
    success: true,
    file: fileMetadata,
  });
}
