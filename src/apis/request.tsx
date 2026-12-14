export type CheckSubscriberWwData = {
  status?: string;
  subscribed?: boolean;
  message?: string;
  service?: string;
  msisdn?: string;
};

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

export function isAlreadySubscribed(data: CheckSubscriberWwData | null): boolean {
  return data?.subscribed === true;
}

export async function checkSubscriberWw(mobileNumber: string) {
  try {
    const res = await fetch("/api/checkjcsubs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        service: "womenworld",
        msisdn: toLocalMsisdn(mobileNumber),
      }),
      cache: "no-store",
    });
    const json = (await res.json()) as CheckSubscriberWwData;
    return { ok: res.ok, status: res.status, data: json };
  } catch (err: unknown) {
    return {
      ok: false,
      status: 0,
      data: null as CheckSubscriberWwData | null,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
