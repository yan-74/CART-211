import './Scenario.css'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useContext, useState } from 'react'
import { GameContext } from './gameContext.js'
import scenarios from './data/scenarios.js'
import Dashboard from './Dashboard.jsx'
import tvVideo from '../assets/156-135737598_tiny.mp4'
import cameraImage from '../assets/camera.png'
import { getCompanyOutlook } from './data/companyStatus.js'

function Scenario() {
    const { scenarioId } = useParams()
    const location = useLocation()
    const navigate = useNavigate()

    /* Stores previous scenario ID */
    const [dismissedScenarioId, setDismissedScenarioId] = useState(null)
    const [overlayManuallyOpened, setOverlayManuallyOpened] = useState(false)

    /* Show overlay if navigating from previous scenario and not dismissed yet */
    const showOverlay = (
        Boolean(location.state?.showOverlay)
        && dismissedScenarioId !== scenarioId
    ) || overlayManuallyOpened

    const game = useContext(GameContext)
    const stats = game.stats
    const companySeverity = getCompanyOutlook(stats).severity
    
    const scenario = scenarios[Number(scenarioId) - 1]
    const nextScenarioId = Number(scenarioId) + 1
    /* if next scenario exists, use the id, otherwise go to finish page */
    const nextDestination = nextScenarioId <= scenarios.length
        ? `/scenario/${nextScenarioId}`
        : '/finish'

    /* on answer click, update stats and navigate to next scenario while updating the showOverlay state */
    function handleChoice(choice) {
        game.updateStats(choice.effects)
        navigate(nextDestination, {
            state: { showOverlay: nextScenarioId <= scenarios.length },
        })
    }

    /* If the scenario doesn't exist, redirect to the first scenario */
    if (!scenario) {
        return <Navigate to="/scenario/1" replace />
    }

    const statLabels = {
        revenue: 'Revenue',
        userTraffic: 'User Traffic',
        userSatisfaction: 'User Satisfaction',
        investorTrust: 'Investor Trust',
    }

    return(
        <div className="scenario-page">
            <div className="tv-frame" aria-hidden="true">
                <div className={`tv-display${companySeverity === 'warning' ? ' tv-display_warning' : companySeverity === 'critical' ? ' tv-display_critical' : ''}`}>
                    {companySeverity === 'critical' && (
                        <img className="tv-camera tv-camera_critical" src={cameraImage} alt="" />
                    )}
                    {companySeverity === 'warning' && (
                        <video
                            className="tv-video tv-video_warning"
                            src={tvVideo}
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                    )}
                </div>
            </div>
            {companySeverity === 'critical' && (
                <div className="tv-frame tv-frame_right" aria-hidden="true">
                    <div className="tv-display tv-display_critical">
                        <img className="tv-camera tv-camera_critical" src={cameraImage} alt="" />
                    </div>
                </div>
            )}
            <p>THE BOARD MEETING</p>
            <h1>
                <button
                    type="button"
                    className="scenario-title-button"
                    onClick={() => setOverlayManuallyOpened(true)}
                >
                    {scenario.title}
                </button>
            </h1>
        
            <Dashboard
                stats={stats}
                statsHistory={game.statsHistory}
                departmentMessages={scenario.departmentMessages}
            />

            <p>Choose how to respond to the situation.</p>
            <div className="answers">
                {scenario.choices.map((choice) => (
                    <button
                        key={choice.label}
                        type="button"
                        onClick={() => handleChoice(choice)}
                    >
                        <span>
                            <b>{choice.label}</b>
                            <hr />
                            {Object.entries(choice.effects).map(([stat, change]) => (
                                <span key={stat}>
                                    {statLabels[stat]}{' '}
                                    <span className={change > 0 ? 'positive' : 'negative'}>
                                        {change > 0 ? '+' : ''}{change}
                                    </span>
                                    {' '}
                                </span>
                            ))}
                        </span>
                    </button>
                ))}
            </div>
            {showOverlay && (
                <div
                    className="scenario-overlay"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="scenario-overlay-title"
                >
                    <h2 id="scenario-overlay-title">{scenario.title}</h2>
                    <p>{scenario.text}</p>
                    <button
                        type="button"
                        autoFocus
                        /* Dismiss the overlay and allow the user to continue */
                        onClick={() => {
                            setDismissedScenarioId(scenarioId)
                            setOverlayManuallyOpened(false)
                        }}
                    >
                        Continue
                    </button>
                </div>
            )}
        </div>
    )
}

export default Scenario;