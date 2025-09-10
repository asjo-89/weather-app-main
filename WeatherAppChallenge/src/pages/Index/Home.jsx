import React from 'react'
import Logo from '../../assets/images/logo.svg'

const Home = () => {
  return (
    <>
    <header>
      <div className="head-container">
        <img src={Logo} />
        <div className="unit-dropdown">
          Units
        </div>
      </div>
    </header>
      <main className="wrapper">

        <div className="welcome-message">
          <h1>How's the sky looking today?</h1>
        </div>

        <div className="input-group">
          <input placeholder="Search for a place..." />
          <button>
            Search
          </button>
        </div>

        <div className="today-container">
          <div className="main-card">            
          </div>
          <div>Feels Like</div>
          <div>Humidity</div>
          <div>Wind</div>
          <div>Percipitation</div>
        </div>

        <div className="daily-container">
          Daily forecast
          <div>1</div>
          <div>2</div>
          <div>3</div>
          <div>4</div>
          <div>5</div>
          <div>6</div>
          <div>7</div>
        </div>

        <div className="hourly-container">
          Hourly forecast
          <select>
            <option>1</option>
          </select>
          <div></div>
        </div>
      </main>
    </>
  )
}

export default Home