import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function getClientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0];
  return req.headers.get("x-real-ip") || "unknown";
}

function detectDevice(userAgent: string) {
  const ua = userAgent.toLowerCase();
  if (ua.includes("iphone")) return "iPhone";
  if (ua.includes("ipad")) return "iPad";
  if (ua.includes("android")) return "Android";
  if (ua.includes("windows")) return "Windows PC";
  if (ua.includes("mac")) return "Mac";
  if (ua.includes("linux")) return "Linux";
  return "Inconnu";
}

export async function POST(req: Request) {
  try {
    const clientJson = await req.json().catch(() => ({}));

    const ip = getClientIp(req);
    const userAgent = req.headers.get("user-agent") || "unknown";
    const device = detectDevice(userAgent);

    const payload = {
      ip,
      userAgent,
      device,
      client: clientJson,
      receivedAt: new Date().toISOString(),
    };

    const saved = await prisma.userInfo.create({
      data: { data: payload },
    });

    return NextResponse.json({ ok: true, id: saved.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
