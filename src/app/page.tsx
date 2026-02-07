"use client";

import { useState } from "react";
import Proposal from "@/components/Proposal";
import Success from "@/components/Success";

export default function Home() {
  const [isAccepted, setIsAccepted] = useState(false);

  return (
    <main className="min-h-screen">
      {isAccepted ? (
        <Success />
      ) : (
        <Proposal onAccept={() => setIsAccepted(true)} />
      )}
    </main>
  );
}
