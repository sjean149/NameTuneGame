import { useState } from "react";
import '../styles/home.css'
import Navbar from "../components/navbar";


import gospelArtists from "../assets/Gospel Harmony in Purple and Gold.png";
import haitianChurch from "../assets/haitianchurch.webp";
import chantDesperance from "../assets/chant-desperance.png";
import pianoHands from "../assets/Playing The Piano Night GIF.gif";

//import GuessSong from "./GuessSong"
import { Link } from "react-router-dom";


function Home() {
  const [numberOfTeams, setNumberOfTeams] = useState(2);

  return (
    <>
      <section id="center">
        <div className="hero">
          <Navbar />
        </div>
        <div className="hero-content">
          <h1>Name that Song</h1>
          <select
            value={numberOfTeams}
            onChange={(e) => setNumberOfTeams(Number(e.target.value))}
          >
            <option value={1}>Solo Player</option>
            <option value={2}>2 Teams</option>
            <option value={3}>3 Teams</option>
            <option value={4}>4 Teams</option>
            <option value={5}>5 Teams</option>
            <option value={6}>6 Teams</option>
          </select>

          <div className="cards-container">
            <section className="song-card">
              <Link to={`/guess/gospel/${numberOfTeams}`}>Gospel Music</Link>
              <img src={gospelArtists} width="170" alt="" />
            </section>
            <section className="song-card">
              <Link to={`guess/haitian/${numberOfTeams}`}>Haitian Worship</Link>
              <img src={haitianChurch} width="170" alt="" />
            </section>
            <section className="song-card">
              <Link to={`./guess/chantdesperance/${numberOfTeams}`}>Chant D'esperance</Link>
              <img src={chantDesperance} width="170" alt="" />
            </section>
            <section className="song-card">
              <Link to={`guess/instrumental hymns/${numberOfTeams}`}>Instrumental Hymns</Link>
              <img src={pianoHands} width="170" alt="" />
            </section>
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
