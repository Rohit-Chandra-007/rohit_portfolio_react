import { useEffect, useState } from "react";

export function useClock() {
    const [time, setTime] = useState("");

    useEffect(() => {
        function updateClock() {
            const now = new Date();
            setTime(
                now.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                })
            );
        }

        updateClock();
        const interval = setInterval(updateClock, 10000); // 10s is enough

        return () => clearInterval(interval);
    }, []);

    return time;
}
