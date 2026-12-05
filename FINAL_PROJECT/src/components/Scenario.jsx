import './Scenario.css'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useContext } from 'react'
import { GameContext } from './gameContext.js'
import scenarios from './data/scenarios.js'
import Dashboard from './Dashboard.jsx'

function Scenario() {
    const { scenarioId } = useParams()
    const game = useContext(GameContext)
    const stats = game.stats
    const scenario = scenarios[Number(scenarioId) - 1]
    const nextScenarioId = Number(scenarioId) + 1
    /* if next scenario exists, use the id, otherwise go to finish page */
    const nextDestination = nextScenarioId <= scenarios.length
        ? `/scenario/${nextScenarioId}`
        : '/finish'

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
            <p>THE BOARD MEETING</p>
            <h1>{scenario.title}</h1>
            <p>{scenario.text}</p>
        
            <Dashboard stats={stats} statsHistory={game.statsHistory} />

            <p>Choose how to respond to the situation.</p>
            <div className="answers">
                {scenario.choices.map((choice) => (
                    <Link
                        key={choice.label}
                        to={nextDestination}
                        onClick={() => {
                            const updatedStats = Object.fromEntries(
                                Object.entries(choice.effects).map(([stat, change]) => [
                                    stat,
                                    stats[stat] + change,
                                ]),
                            )
                            game.updateStats(updatedStats)
                        }}
                    >
                        <span>
                            {choice.label}
                            <hr />
                            {choice.description}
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
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Scenario;