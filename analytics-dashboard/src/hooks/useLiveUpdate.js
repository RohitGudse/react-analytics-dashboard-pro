import { useEffect, useState } from "react";
export const useLiveUpdate = () => {
    const [live, setLive] = useState(true);
    useEffect(() => {
        const i = setInterval(() => setLive(v => !v), 2000);
        return () => clearInterval(i);
    }, []);
    return live;
};