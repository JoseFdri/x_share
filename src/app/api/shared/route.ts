import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function GET() {
  return NextResponse.json(store.getState());
}

export async function POST(request: Request) {
  const body = await request.json();

  if (typeof body.text === "string") {
    store.setText(body.text);
    return NextResponse.json({ success: true, text: store.getText() });
  }

  return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
}
