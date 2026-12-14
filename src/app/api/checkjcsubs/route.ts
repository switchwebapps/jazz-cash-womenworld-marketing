import { NextResponse } from "next/server";

const UPSTREAM = "https://walletcheck.ersaal.pk/api/checkjcsubs";
const SERVICE = "womenworld";

function toLocalMsisdn(msisdn: string): string {
  const digits = msisdn.replace(/\D/g, "");
  if (digits.startsWith("92") && digits.length === 12) {
    return `0${digits.slice(2)}`;
  }
  if (digits.startsWith("3") && digits.length === 10) {
    return `0${digits}`;
  }
  return digits;
}

export async function POST(request: Request) {
  try {
    const { msisdn } = (await request.json()) as { msisdn?: string };

    if (!msisdn) {
      return NextResponse.json(
        { success: false, message: "msisdn is required" },
        { status: 400 }
      );
    }

    const response = await fetch(UPSTREAM, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        service: SERVICE,
        msisdn: toLocalMsisdn(msisdn),
      }),
      cache: "no-store",
    });

    const text = await response.text();

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = {
        success: false,
        message: "Invalid JSON returned from upstream",
        response: text,
      };
    }

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: err instanceof Error ? err.message : "Upstream request failed",
      },
      { status: 500 }
    );
  }
}
