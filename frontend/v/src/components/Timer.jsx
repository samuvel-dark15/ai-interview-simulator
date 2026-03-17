import React, { useEffect, useState } from "react";

function Timer() {

  const [time, setTime] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);

  }, []);

  return (
    <h3>Timer: {time}s</h3>
  );

}

export default Timer;