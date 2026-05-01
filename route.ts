import { NextResponse } from "next/server";

interface Feedback {
  name: string;
  message: string;
  createdAt: Date;
}

// eslint-disable-next-line prefer-const
let feedbacks: Feedback[] = [];



export async function POST(req: Request) {
  const { name, message } = await req.json();

  if (!name || !message) {
    return NextResponse.json({ error: "Name and message are required" }, { status: 400 });
  }
  if (message.length < 10 || message.length > 200) {
    return NextResponse.json({ error: "Message must be 10–200 characters" }, { status: 400 });
  }
  if (feedbacks.some(fb => fb.message === message)) {
    return NextResponse.json({ error: "Duplicate feedback not allowed" }, { status: 400 });
  }

  const newFeedback: Feedback = { name, message, createdAt: new Date() };
  feedbacks.unshift(newFeedback);

  return NextResponse.json(feedbacks, { status: 200 });
}

export async function GET() {
  return NextResponse.json(feedbacks, { status: 200 });
}
