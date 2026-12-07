import './Start.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Scenario from './Scenario.jsx'
import Finish from './Finish.jsx'
import { GameProvider } from './GameContext.jsx'

function StartScreen() {
    return(
        <div className="start-page">
            <h1>The Board Meeting</h1>
            <p>Welcome! You have just been appointed as CEO of the digital platform Twooter. Your goal is to make it as successful as possible--what that means is up to you. <br></br>Will you strive for user perfection? Bend for your investor overlords? Or try to achieve both? <br></br> Your choices will shape the future of the company.</p>
            <Link
                to="/scenario/1"
                state={{ showOverlay: true }}
            >
                Enter the Meeting Room
            </Link>
            <footer>Yan Chi Ng - CART 211 Final Project - 2026</footer>
        </div>
    )
}

function Start() {
    return(
        <BrowserRouter basename="/CART-211/final_project">
            <GameProvider>
                <Routes>
                    <Route path="/" element={<StartScreen />} />
                    <Route path="/scenario/:scenarioId" element={<Scenario />} />
                    <Route path="/finish" element={<Finish />} />
                </Routes>
            </GameProvider>
        </BrowserRouter>
    )
}

export default Start;