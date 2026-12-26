"use client";

import { useEffect } from "react";
import { SystemStatePage } from "@/components/ui";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Kept quiet on client UI; real error reporting hooks in during backend phase.
    void error;
  }, [error]);

  return <SystemStatePage variant="500" onRetry={reset} />;
}
