import { useEffect, useRef } from "react";

export function useCampaignSSE(url, onMessage) {
  const eventSourceRef = useRef(null);

  useEffect(() => {
    // ✅ Prevent multiple connections
    if (eventSourceRef.current) return;

    const source = new EventSource(url);
    eventSourceRef.current = source;

    source.onmessage = (event) => {
      const data = JSON.parse(event.data);
      onMessage(data); // data CHANGES, connection DOES NOT
    };

    source.onerror = (err) => {
      console.error("SSE error", err);
      source.close();
      eventSourceRef.current = null;
    };

    return () => {
      source.close();
      eventSourceRef.current = null;
    };
  }, [url]); // ⚠️ DO NOT put onMessage here
}
