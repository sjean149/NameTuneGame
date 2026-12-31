import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


function TeamCard({id, name}){


    const [teamName, setTeamName] = useState(name);
    const [score, updateScore] = useState(0);



    return (
      <>
        <div className="w-48 rounded-xl shadow-lg bg-amber-50 p-2">
          <div className="px-6 py-4 ">
            <input
              type="text"
              maxLength={15}
              className="w-full text-center rounded font-bold text-xl mb-2 text-slate-900"
              placeholder="Team 1"
              value={teamName}
              onChange={(e) => {
                setTeamName(e.target.value);
              }}
            />
            <br />
            <div className="px-2 py-2 bg-indigo-600 text-center font-bold rounded-2xl text-amber-50">
              {score}
            </div>
            <div className="mt-2 text-2xl flex justify-between gap-4">
              <button
                className="flex-1 rounded-lg border-2 hover:bg-violet-200 px-4 border-violet-300 py-1 font-bold text-2xl text-black "
                onClick={(e) => updateScore(score + 10)}
              >
                +
              </button>
              <button
                className="flex-1 rounded-lg border-2 hover:bg-violet-200 px-4 border-violet-300 py-1 font-bold text-2xl text-black "
                onClick={(e) => {
                  updateScore(score - 10);
                }}
              >
                -
              </button>
            </div>
          </div>
        </div>
      </>
    );
}

export default TeamCard;