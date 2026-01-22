import { NextResponse } from "next/server";
import { readFile, stat } from "fs/promises";
import { join } from "path";
import { store } from "@/lib/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const fileMetadata = store.getFile(id);

  if (!fileMetadata) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  const filePath = join(process.cwd(), "uploads", id);

  try {
    await stat(filePath);
  } catch {
    return NextResponse.json(
      { error: "File not found on disk" },
      { status: 404 }
    );
  }

  const fileBuffer = await readFile(filePath);

  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": fileMetadata.mimeType,
      "Content-Disposition": `attachment; filename="${encodeURIComponent(fileMetadata.name)}"`,
      "Content-Length": fileMetadata.size.toString(),
    },
  });
}
