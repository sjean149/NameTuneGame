import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/GuessSong.css";

import { songs } from "../soundClips/chantDesperance/songs";
import TeamCard from "../components/teamCard";

function GuessSong() {
  const { category, teams } = useParams();

  // Create teams based on the number passed through the URL
  const numberOfTeams = Number(teams);

  const teamsArr = Array.from({ length: numberOfTeams }, (_, index) => ({
    id: index + 1,
    name: `Team ${index + 1}`,
  }));

  // Game states
  const [roundNumber, setRoundNumber] = useState(1);
  const [songNumber, setSongNumber] = useState(0);
  const [hintNumber, setHintNumber] = useState(0);
  const [hasAnswer, setHasAnswer] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  // Answer inputs
  const [songGuess, setSongGuess] = useState("");
  const [artistGuess, setArtistGuess] = useState("");

  const currentSong = songs[songNumber];

  const progressValue = (songNumber / songs.length) * 100;

  // Play a hint for the requested number of second
  useEffect(() => {
    if (!currentSong || hintNumber === 0) return;

  
      const song = new Audio(currentSong.audioLink);
      song.currentTime = currentSong.startTime;
      song.play();
    

   const timer = setTimeout(() => {
     song.pause();
   }, hintNumber * 2000);
  
    return ()=>{
      clearTimeout(timer);
      song.pause()
    }
    
  }, [hintNumber, currentSong]);

  // Check song answer
  function checkAnswer() {
    const tempAnswer = songGuess.trim().toLowerCase();

    const songName = currentSong.name?.toLowerCase();
    const songAlt = currentSong.alternativeName?.toLowerCase();

    if (tempAnswer === songName || tempAnswer === songAlt) {
      setHasAnswer(true);
    }
  }

  // Move to next song
  function nextSong() {
    if (songNumber < songs.length - 1) {
      const nextNumber = songNumber + 1;

      setSongNumber(nextNumber);

      // Start a new round after every 8 songs
      if (nextNumber % 8 === 0) {
        setRoundNumber((prev) => prev + 1);
      }

      // Reset game states
      setHintNumber(0);
      setHasAnswer(false);
      setShowAnswers(false);
      setSongGuess("");
      setArtistGuess("");
    } else {
      console.log("Game over");
    }
  }

  if (!currentSong) {
    return <div className="text-white p-8">No songs available.</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-2">
        {/* LEFT SIDE: TEAM SCOREBOARD */}
        <aside className="w-full md:w-64 lg:w-72 shrink-0">
          <h2 className="text-xl font-bold mb-4">Scoreboard</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
            {teamsArr.map((team) => (
              <TeamCard key={team.id} id={team.id} name={team.name} />
            ))}
          </div>
        </aside>

        {/* RIGHT SIDE: GAME */}
        <main className="flex-1 min-w-0">
          <div className="w-full bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 md:p-15">
            {/* HEADER */}
            <div className="flex flex-wrap justify-between items-center gap-3 mb-8">
              <h1 className="text-3xl font-bold">Guess the Song</h1>

              <span className="text-gray-400">Round {roundNumber} of 2</span>
            </div>

            {/* PROGRESS BAR */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Song {songNumber + 1} of 8</span>

                <span>{Math.round(progressValue)}%</span>
              </div>

              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all"
                  style={{ width: `${progressValue}%` }}
                />
              </div>
            </div>

            {/* SONG SECTION */}
            <div className="text-center py-6">
              <h2 className="text-xl font-semibold mb-6">Identify the song!</h2>

              {/* HINT BUTTONS */}
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <button
                  onClick={() => setHintNumber(1)}
                  className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold"
                >
                  PLAY 1 SECOND
                </button>

                {hintNumber > 0 && (
                  <button
                    onClick={() => setHintNumber(2)}
                    className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold"
                  >
                    PLAY 3 SECONDS
                  </button>
                )}

                {hintNumber > 1 && (
                  <button
                    onClick={() => setHintNumber(3)}
                    className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold"
                  >
                    PLAY 5 SECONDS
                  </button>
                )}
              </div>

              <p className="text-gray-400 text-sm mb-8">
                Hints used: {hintNumber}
              </p>

              {/* ANSWER INPUTS */}
              <div className="max-w-md mx-auto space-y-4">
                <input
                  type="text"
                  placeholder="Song name"
                  value={songGuess}
                  onChange={(e) => setSongGuess(e.target.value)}
                  className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600 text-white"
                />

                <input
                  type="text"
                  placeholder="Artist name"
                  value={artistGuess}
                  onChange={(e) => setArtistGuess(e.target.value)}
                  className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600 text-white"
                />

                <button
                  onClick={checkAnswer}
                  className="w-full bg-green-600 hover:bg-green-700 px-5 py-3 rounded-lg font-semibold"
                >
                  Submit Answer
                </button>
              </div>

              {/* CORRECT ANSWER */}
              {hasAnswer && (
                <p className="text-green-400 font-bold mt-6">
                  Correct! The song is {currentSong.name}.
                </p>
              )}

              {/* VIEW ANSWERS */}
              <button
                onClick={() => setShowAnswers((prev) => !prev)}
                className="mt-6 bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-lg"
              >
                {showAnswers ? "Hide Answers" : "View Answers"}
              </button>

              {showAnswers && (
                <div className="mt-5 bg-slate-800 rounded-xl p-5">
                  <h3 className="text-lg font-bold mb-2">Answers</h3>

                  <p>Song: {currentSong.name}</p>

                  <p>
                    Artist:{" "}
                    {(
                      currentSong as (typeof songs)[number] & {
                        artist?: string;
                      }
                    ).artist ?? "Artist information unavailable"}
                  </p>
                </div>
              )}

              {/* NEXT SONG */}
              <div className="mt-10">
                <button
                  onClick={nextSong}
                  className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg font-bold"
                >
                  Next Song →
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default GuessSong;
