import React, { useState } from "react";

function TeamCard(teamNames){
    const teamName = useState([]);
    const [score, updateScore] = useState(0);

    for name in teamNames
        teamName.push(name)

    return (
        <>
        <div className="">
            <section>
                <h1>Team 1</h1>
            </section>

        </div>

        </>
    )
}

export default TeamCard;