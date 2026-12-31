import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function RoundScreen() {
  const { roundNumber, category, teams, songNumber } = useParams();

 
  const navigate = useNavigate();

  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (countdown === 0) {
        navigate(`/guess/${category}/${teams}/${songNumber}`)
        return
    };

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, navigate, category, teams, songNumber]);

  

  return (
    <div className="flex items-center justify-center min-h-screen dark:bg-slate-900">
      <div className="text-center dark:bg-slate-800 max-w-md w-full mx-auto px-12 py-10 rounded-4xl">
        <h1 className="text-3xl font-bold text-white">
          Get Ready for Round {roundNumber}!!
        </h1>

        <p>{roundNumber === "1" ? "Each team takes turns guessing the song. Double your points with the artist name. If the first team gets it wrong, the next team can try to steal" : " "}</p>       

        <p className="text-white mt-6">
          {countdown > 0 ? "Loading in..." : "Let's Go!"}
        </p>

        <h2 className="text-6xl font-bold text-white mt-4">
          {countdown > 0 ? countdown : "GO!"}
        </h2>
      </div>
    </div>
  );
}

export default RoundScreen;
