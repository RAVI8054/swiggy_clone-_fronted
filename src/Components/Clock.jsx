import React, { useEffect, useState } from 'react';

function Clock() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="flex items-center justify-center h-[75vh] bg-gray-100 dark:bg-gray-800 transition-colors duration-500">
            <div className="text-gray-900 dark:text-white text-5xl md:text-6xl lg:text-7xl font-semibold px-6 py-4 rounded-xl bg-white/70 dark:bg-white/10 shadow-xl backdrop-blur">
                {time}
            </div>
        </div>
    );
}

export default Clock;
