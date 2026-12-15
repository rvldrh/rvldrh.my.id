"use client";

import { useEffect, useState } from "react";

const fmt = (tz: string) =>
  new Date().toLocaleTimeString("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" });

export default function LiveClock({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(fmt(timeZone));
    const t = setInterval(() => setTime(fmt(timeZone)), 15_000);
    return () => clearInterval(t);
  }, [timeZone]);

  return <time suppressHydrationWarning>{time ?? "--:--"}</time>;
}
