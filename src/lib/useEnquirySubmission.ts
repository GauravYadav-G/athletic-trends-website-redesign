import { useRef, useState } from "react";

const deliveryError = "We couldn’t send your enquiry. Please try again or contact us by phone or WhatsApp.";

export function useEnquirySubmission() {
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const inFlight = useRef(false);

  async function send(kind: "contact" | "quote", fields: Record<string, string>) {
    if (inFlight.current) return false;
    inFlight.current = true;
    setIsSending(true);
    setError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: AbortSignal.timeout(20_000),
        body: JSON.stringify({ kind, fields }),
      });

      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

      if (response.ok && result?.ok === true) {
        return true;
      }

      if ((response.status === 400 || response.status === 429) && typeof result?.error === "string" && result.error) {
        setError(result.error);
        return false;
      }
    } catch {
      // Keep the form available for a retry.
    } finally {
      inFlight.current = false;
      setIsSending(false);
    }

    setError(deliveryError);
    return false;
  }

  return { send, isSending, error };
}
