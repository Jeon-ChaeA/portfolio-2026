import Anthropic from "@anthropic-ai/sdk";
import { assistantContext } from "@/lib/profile";

export const runtime = "nodejs";

// 공개 데모라 입력 길이를 제한합니다(남용·비용 방어).
const MAX_LEN = 500;

// 모델은 환경변수로 교체 가능. 기본은 최신 Opus.
// 공개 데모라면 비용·속도를 위해 ANTHROPIC_MODEL=claude-haiku-4-5 권장.
// ponytail: IP 레이트리밋 없음 — 트래픽이 붙으면 Upstash 등 KV 스토어로 추가.
const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: "서버에 ANTHROPIC_API_KEY가 설정되지 않았습니다." },
      { status: 500 },
    );
  }

  let question: unknown;
  try {
    ({ question } = await req.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof question !== "string" || question.trim().length === 0) {
    return Response.json({ error: "질문을 입력하세요." }, { status: 400 });
  }
  if (question.length > MAX_LEN) {
    return Response.json(
      { error: `질문은 ${MAX_LEN}자 이내로 입력하세요.` },
      { status: 400 },
    );
  }

  const client = new Anthropic();

  try {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 600,
      output_config: { effort: "low" }, // 데모라 빠르고 저렴하게
      system: assistantContext,
      messages: [{ role: "user", content: question }],
    });
    const answer = res.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    return Response.json({ answer });
  } catch (err) {
    console.error("demo route error:", err);
    return Response.json(
      { error: "답변 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 },
    );
  }
}
