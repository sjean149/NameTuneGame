import { useState } from 'react';
import '../styles/GuessSong.css'
import { useParams } from 'react-router-dom';
import { songs } from '../soundClips/chantDesperance/songs';


function GuessSong(){
    const { category } = useParams();

    const [roundNumber, setRoundNumber] = useState(1);
    const [songNumber, setSongNumber] = useState(0);
    const [hintNumber, setHintNumber] = useState(0);
    const [hasAnswer, setHasAnswer] = useState(false);

    const currentSong = songs[songNumber];

    //Calculate progress percentage for bar
    const progressValue = (songNumber / songs.length) * 100;
    
    // Move to the next song
    function nextSong() {
        setSongNumber(songNumber + 1);
        setHintNumber(0);
        setHasAnswer(false);
    }

    const checkAnswer = (e) => {
        const tempAnswer = e.target.value.toLowerCase();

        if (currentSong.name.toLowerCase() === tempAnswer) {
          setHasAnswer(true);
        }
    }


return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 py-10">

        <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 md:p-10">

            {/* Game Header */}
            <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
                    Guess the Tune {category} Edition
                </span>  

                <span className="bg-slate-800 text-slate-300 px-4 py-2 rounded-full text-sm">
                    Round {roundNumber} of 2
                </span>
            </div>

            {/* Song Progress */}
            <div className="mb-8">
                <div className="flex justify-between text-sm text-slate-400 mb-2">
                    <span>Song {songNumber + 1} of 8</span>
                    <span>{Math.round(progressValue)}% Complete</span>
                </div>

                <progress
                    id="file"
                    value={progressValue}
                    max={100}
                    className="w-full h-2 accent-indigo-500"
                />
            </div>

            {/* Instructions */}
            <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-3">
                    Name This Song!
                </h2>

                <p className="text-slate-400 text-sm md:text-base">
                    Double your points by identifying the artist.
                </p>

                <p className="text-indigo-300 text-sm mt-2">
                    Start with just 1 second. Need help? Unlock longer sound clips.
                </p>
            </div>

            {/* Audio Buttons */}
            <section className="flex flex-col sm:flex-row justify-center gap-4 mb-8">

                <button
                    onClick={() => setHintNumber(1)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-6 rounded-xl transition duration-200 shadow-lg"
                >
                    ▶ PLAY 1 SECOND
                </button>

                {hintNumber > 0 && (
                    <button
                        onClick={() => setHintNumber(2)}
                        className="bg-violet-600 hover:bg-violet-500 text-white font-bold py-4 px-6 rounded-xl transition duration-200"
                    >
                        ▶ PLAY 3 SECONDS
                    </button>
                )}

                {hintNumber > 1 && (
                    <button
                        onClick={() => setHintNumber(3)}
                        className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 px-6 rounded-xl transition duration-200"
                    >
                        ▶ PLAY 5 SECONDS
                    </button>
                )}

            </section>

            {/* Answer Inputs */}
            <div className="flex gap-2 mb-6">
                <input
                    type="text"
                    placeholder="Enter Song Name (+1 point)"
                    onChange={checkAnswer}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <input
                    type="text"
                    placeholder="Enter Artist (+1 point)"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>

            {/* Answer Button */}
            <button onClick={()=>setHasAnswer(true)} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition duration-200 mb-8">
                View Answers
            </button>

            {/* Answer Reveal */}
            {hasAnswer &&
            <section className="bg-slate-800 border border-slate-700 rounded-xl p-5 text-center">

                <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">
                    Correct Answer
                </p>

                <h2 className="text-xl md:text-2xl font-bold mb-2">
                    {currentSong.name}
                </h2>

                <span className="inline-block bg-indigo-500/20 text-indigo-300 px-4 py-1 rounded-full text-sm capitalize mb-5">
                    {currentSong.category}
                </span>

                <button
                    onClick={nextSong}
                    className="block w-full bg-white hover:bg-slate-200 text-slate-900 font-bold py-3 rounded-xl transition duration-200"
                >
                    Next Song →
                </button>

            </section>
}

        </div>
    </div>
);

}

export default GuessSong;