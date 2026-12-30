import { useRef, useState } from "react";
import { CONTACT } from "../data/catalog";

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
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: AbortSignal.timeout(15_000),
        body: JSON.stringify({
          ...fields,
          _subject: kind === "contact" ? "New website contact message" : "New website quote enquiry",
          _template: "table",
          _replyto: fields.email?.trim() || undefined,
        }),
      });
      const result = await response.json();
      const activationRequired = typeof result.message === "string" &&
        /activat|confirm.*email|email.*confirm/i.test(result.message);

      if (response.ok && !activationRequired && (result.success === true || result.success === "true")) {
        return true;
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
