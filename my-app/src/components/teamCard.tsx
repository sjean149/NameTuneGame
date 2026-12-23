import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


function TeamCard({id, name}){


    const [teamName, setTeamName] = useState(name);
    const [score, updateScore] = useState(0);



    return (
      <>
        <div className="max-w-40 rounded overflow-hidden shadow-lg bg-amber-50 px-0.5">
          <div className="px-6 py-4 ">
            <input
              type="text"
              className="font-bold text-xl mb-2 text-slate-900"
              placeholder="Team 1"
              value={teamName}
              onChange={(e) => {
                setTeamName(e.target.value);
              }}
            />
            <br />
            <div className="px-2 py-2 bg-indigo-600 text-center rounded-2xl text-amber-50">
              {score}
            </div>
            <div className="text-2xl justify-between gap-10">
              <button
                className="border-2 px-auto hover:bg-violet-200 "
                onClick={(e) => updateScore(score + 10)}
              >
                +
              </button>
              <button
                className="border-2 px-auto hover:bg-violet-200"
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