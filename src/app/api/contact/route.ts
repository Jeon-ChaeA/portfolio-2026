import { Resend } from "resend";
import { profile } from "@/lib/profile";

export const runtime = "nodejs";

const MAX = { name: 100, email: 200, message: 3000 };
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function POST(req: Request) {
  if (!process.env.RESEND_API_KEY) {
    return Response.json({ error: "메일 전송이 아직 설정되지 않았습니다." }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const name = String(data?.name ?? "").trim();
  const email = String(data?.email ?? "").trim();
  const message = String(data?.message ?? "").trim();

  if (!email || !message) {
    return Response.json({ error: "이메일과 메시지를 입력해 주세요." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "이메일 형식을 확인해 주세요." }, { status: 400 });
  }
  if (name.length > MAX.name || email.length > MAX.email || message.length > MAX.message) {
    return Response.json({ error: "입력이 너무 깁니다." }, { status: 400 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO || profile.email,
      replyTo: email,
      subject: `포트폴리오 문의${name ? ` · ${name}` : ""}`,
      text: `이름: ${name || "(미기재)"}\n이메일: ${email}\n\n${message}`,
    });
    if (error) {
      console.error("resend error:", error);
      return Response.json({ error: "전송에 실패했습니다. 잠시 후 다시 시도해 주세요." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("contact route error:", err);
    return Response.json({ error: "전송 중 오류가 발생했습니다." }, { status: 500 });
  }
}
