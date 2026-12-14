import React from "react";
import { useState } from "react"

function RoundScreen(roundNum){
    const [round, setRoundNumber] = useState(1);

    return(
        <>
        <div className="content-center dark:bg-slate-800 max-w-md mx-auto max-h my-auto px-12 py-10 rounded-4xl">
           <h1 >Get Ready for Round {round}!!</h1> 
           <p>Loading in</p>
           
        </div>
        
        </>
    )
}

export default RoundScreen;