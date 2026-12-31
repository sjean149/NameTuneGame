import { useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/GuessSong.css";

import { songs as chantDesperanceSongs } from "../soundClips/chantDesperance/chantDesperance";
import { songs as ccmSongs } from "../soundClips/CCM/ccm";
import { songs as gospelSongs } from "../soundClips/gospel/gospel";

import TeamCard from "../components/teamCard";


function GuessSong() {
  const { category, teams, songNumberCarry } = useParams();

  //init navigate
  const navigate = useNavigate();

  // Create teams based on the number passed through the URL
  const numberOfTeams = Number(teams);

  const teamsArr = Array.from({ length: numberOfTeams }, (_, index) => ({
    id: index + 1,
    name: `Team ${index + 1}`,
  }));

  // Game states
  const [roundNumber, setRoundNumber] = useState(1);
  const [songNumber, setSongNumber] = useState(Number(songNumberCarry) || 0);
  const [hintNumber, setHintNumber] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false); 
  const [checkAnswerVar, setCheckAnswerVar] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  console.log(`song number carry + ${songNumberCarry}`);
  console.log(`song number ${songNumber}`);

  // Answer inputs
  const [songGuess, setSongGuess] = useState("");
  const [artistGuess, setArtistGuess] = useState("");

  const songs = chooseSongs(category ?? "");
  const currentSong = songs[songNumber];

  const maxSongs = teams === "4" || teams === "5" ? 20 : 18;
  const progressValue = (songNumber / maxSongs) * 100;

  function chooseSongs(category: string) {
    switch (category.toLowerCase()) {
      case "gospel":
        return gospelSongs;
      case "ccm":
        return ccmSongs;
      case "chantDesperance":
        return chantDesperanceSongs;
      default:
        return [];
    }
  }

  // Play a hint for the requested number of second
  useEffect(() => {
    if (!currentSong || hintNumber === 0) return;

    const song = new Audio(currentSong.audioLinkLyric);
    song.currentTime = currentSong.startTime;
    console.log("current song", currentSong);

    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const start = async () => {
      try {
        await song.play(); // wait until playback has really started
        if (cancelled) return;
        timer = setTimeout(() => song.pause(), hintNumber * 1000);
      } catch (err) {
        // pause() or a cleanup interrupted play(): expected, so ignore it
        if (err.name !== "AbortError") console.error(err );
      }
    };

    start();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      song.pause(); // stops the old clip when hintNumber or the song changes
    };
  }, [hintNumber, currentSong]);

  // Check song answer
  function checkAnswer() {
    setCheckAnswerVar(true);
    
    //trim characters on song and artist guess
    setSongGuess(songGuess.trim().toLowerCase().replace(/[^a-zA-Z0-9]/g, ""));
    setArtistGuess(artistGuess.trim().toLowerCase().replace(/[^a-zA-Z0-9]/g, ""));

    const songName = currentSong.name
      ?.toLowerCase();

    if (songGuess === songName.replace(/[^a-zA-Z0-9]/g, "")) {
      setIsCorrect(true);
      
    } else {
      setIsCorrect(false);
    }
  }

  // Move to next song
  function nextSong() {
    if (songNumber < maxSongs - 1) {
      const nextNumber = songNumber + 1;

      setSongNumber(nextNumber);

      const isNewRound =
        (maxSongs !== 20 && nextNumber % 6 === 0) ||
        (maxSongs === 20 && nextNumber % 5 === 0);

      if (isNewRound) {
        const nextRound = roundNumber + 1;
        setRoundNumber(nextRound);
        navigate(`/guess/${category}/${teams}/${songNumber}/round/${nextRound}`);
      }

      // Reset game states
      setHintNumber(0);
      setIsCorrect(false);
      setCheckAnswerVar(false);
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

          <div className="flex flex-row flex-wrap md:flex-col gap-3 items-center">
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

              <div className="flex-col">
                {/* ANSWER INPUTS */}
                <div className="flex flex-col md:flex-row gap-3 m-2 w-full">
                  <input
                    type="text"
                    placeholder="Song name"
                    onChange={(e) => setSongGuess(e.target.value)}
                    className={`flex-1 p-3 rounded-lg border border-slate-600 text-white ${checkAnswerVar ? (isCorrect ? "animate-[bounce_1s_1 bg-green-600" : "bg-red-600") : "bg-slate-800"}`}
                  />
                  {category != "chantdesperance" && (
                    <input
                      type="text"
                      placeholder="Artist name"
                      onChange={(e) => setArtistGuess(e.target.value)}
                      className="flex-1 p-3 rounded-lg bg-slate-800 border border-slate-600 text-white"
                    />
                  )}
                </div>

                <button
                  onClick={checkAnswer}
                  className="w-full bg-green-600 hover:bg-green-700 px-5 py-3 rounded-lg font-semibold"
                >
                  Submit Answer
                </button>
              </div>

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
