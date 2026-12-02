import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import gospelArtists from './assets/Gospel Harmony in Purple and Gold.png'
import haitianChurch from './assets/haitianchurch.webp'
import chantDesperance from './assets/chant-desperance.png'
import pianoHands from './assets/Playing The Piano Night GIF.gif'
import './App.css'

function App() {
  const [numberOfTeams, setNumberOfTeams] = useState(2)


  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div className="hero-content">
          <h1>Name that Song</h1>
          <select value={numberOfTeams} onChange={(e)=>setNumberOfTeams(Number(e.target.value))}>
            <option value={2}>2 Teams</option>
            <option value={3}>3 Teams</option>
            <option value={4}>4 Teams</option>
            <option value={5}>5 Teams</option>
            <option value={6}>6 Teams</option>
          </select>

          <div className="cards-container">
            <section className="song-card">
              <p>Gospel Music</p>
              <img src={gospelArtists} width="170" alt="" />
            </section>
            <section className="song-card">
              <p>Haitian Worship</p>
              <img src={haitianChurch} width="170" alt="" />
            </section>
            <section className="song-card">
              <p>Chant Desperance</p>
              <img src={chantDesperance} width="170" alt="" />
            </section>
            <section className="song-card">
              <p>Instrumental Hymns</p>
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

export default App
