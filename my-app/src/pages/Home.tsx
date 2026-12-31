import { useState } from "react";
import '../styles/Home.css'

import gospelArtists from "../assets/Gospel Harmony in Purple and Gold.png";
import ccmArtists from "../assets/ccmArtists.png"
//import haitianChurch from "../assets/haitianchurch.webp";
import chantDesperance from "../assets/chant-desperance.png";
//import pianoHands from "../assets/Playing The Piano Night GIF.gif";

//import GuessSong from "./GuessSong"
import { Link } from "react-router-dom";


function Home() {
  const [numberOfTeams, setNumberOfTeams] = useState(2);

  return (
    <>
      <section id="center items-center">
        <div className="hero-content">
          <h1>Name that Song</h1>
          <select
            value={numberOfTeams}
            onChange={(e) => setNumberOfTeams(Number(e.target.value))}
            className="auto"
          >
            <option value={1}>Solo Player</option>
            <option value={2}>2 Teams</option>
            <option value={3}>3 Teams</option>
            <option value={4}>4 Teams</option>
            <option value={5}>5 Teams</option>
            <option value={6}>6 Teams</option>
          </select>

          <div className="cards-container flex flex-wrap  justify-center gap-6">
            <section className="song-card">
              <Link to={`/guess/gospel/${numberOfTeams}`}>Gospel Music</Link>
              <img src={gospelArtists} width="170" alt="" />
            </section>
            <section className="song-card flex flex-col items-center">
              <Link to={`/guess/CCM/${numberOfTeams}`}>
                Christian Contemporary
              </Link>
              <img src={ccmArtists} width="170" alt="" />
            </section>
            <section className="song-card">
              <Link to={`./guess/chantDesperance/${numberOfTeams}`}>
                Chant D'esperance
              </Link>
              <img src={chantDesperance} width="170" alt="" />
            </section>

            {/* <section className="song-card">
              <Link to={`guess/creole/${numberOfTeams}`}>
                Haitian Creole Worship
              </Link>
              <img src={haitianChurch} width="170" alt="" />
            </section>
            <section className="song-card">
              <Link to={`/guess/french/${numberOfTeams}`}>French</Link>
              <img src={gospelArtists} width="170" alt="" />
            </section>
            <section className="song-card">
              <Link to={`guess/instrumentalhymns/${numberOfTeams}`}>
                Instrumental Hymns
              </Link>
              <img src={pianoHands} width="170" alt="" /></section>*/}
          </div>
        </div>
      </section>

      <div className="ticks"></div>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default Home;
