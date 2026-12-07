import './Finish.css'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { GameContext } from './gameContext.js'
import { getDepartmentSeverities } from './data/companyStatus.js'

function Finish() {
    const game = useContext(GameContext)
    const stats = game.stats
    const getChangeFromInitial = (value) => {
        const change = value - 50
        return `${change > 0 ? "+" : ""}${change}% from initial value`
    }
    const statChanges = {
        revenue: getChangeFromInitial(stats.revenue),
        investorTrust: getChangeFromInitial(stats.investorTrust),
        userSatisfaction: getChangeFromInitial(stats.userSatisfaction),
        userTraffic: getChangeFromInitial(stats.userTraffic),
    }
    const departmentSeverities = getDepartmentSeverities(game.stats)
    let ending;
    
    switch (true) {
        case departmentSeverities.finance === "critical":
            ending = "Financial Crisis"
            break;
        case departmentSeverities.investorRelations === "critical":
            ending = "Investor Crisis"
            break;
        case departmentSeverities.marketing === "critical":
            ending = "User Crisis"
            break;
        case departmentSeverities.finance === "normal" && departmentSeverities.product === "critical":
            ending = "Profitable but Hostile"
            break;
        case Object.values(departmentSeverities).some((severity) => severity === "warning"):
            ending = "Uncertain Future"
            break;
        default:
            ending = "Regular Operations"
    }

    const endingSeverity = {
        "Financial Crisis": "critical",
        "Investor Crisis": "critical",
        "User Crisis": "critical",
        "Profitable but Hostile": "warning",
        "Uncertain Future": "warning",
        "Regular Operations": "normal",
    }[ending]

    const endingMessages = {
        "Financial Crisis": "The company's financial position has become unsustainable. After repeated attempts to increase revenue failed to produce lasting results, the company can no longer afford to maintain its operations. Its future is now uncertain, and bankruptcy seems inevitable.",
        "Investor Crisis": "Shareholders have lost confidence in the company's leadership and its long-term direction. After months of disappointing results, the board has stepped in and removed the CEO. The company's future will be decided under new management.",
        "User Crisis": "Users have gradually abandoned the platform in favour of alternatives. With its audience disappearing, advertisers are no longer interested in investing, leaving the company with little room to recover. The platform that once attracted people from all around the world has become irrelevant.",
        "Profitable but Hostile": "The company has achieved impressive financial results, but its success has come at a cost. Aggressive advertising, data collection, and monetization have left users increasingly dissatisfied. The company is making money, but the people who made it successful are paying the price.",
        "Uncertain Future": "The company has managed to stay operational without experiencing a major collapse. However, its performance remains mixed, and there are still challenges to address. The company survives, but its long-term success is far from guaranteed.",
        "Regular Operations": "The company has maintained steady operations and continued to serve its users while adapting to a changing market. Although there is still room for improvement, the business remains stable and has a solid foundation to build on. The company is well-positioned to keep growing into the future."
    };

    return(
        <div className="finish-page">
            <h1>Company Report</h1>
            <h2>End of Fiscal Year Review</h2>
            <div className="finish-ending-card">
                <h3 className={`finish-ending-title finish-ending-title_${endingSeverity}`}>
                    Final Company Status: {ending}
                </h3>
                <p>{endingMessages[ending]}</p>
                <p>Final Stats:</p>

                <div className="finish-stats">
                    <div className="finish-stat">
                        <label htmlFor="revenue">Revenue</label>
                        <progress id="revenue" value={stats.revenue} min="0" max="100" />
                        <span>{stats.revenue}%</span>
                        <span className="finish-stat-change">{statChanges.revenue}</span>
                    </div>
                    <div className="finish-stat">
                        <label htmlFor="investor-trust">Investor Trust</label>
                        <progress id="investor-trust" value={stats.investorTrust} min="0" max="100" />
                        <span>{stats.investorTrust}%</span>
                        <span className="finish-stat-change">{statChanges.investorTrust}</span>
                    </div>
                    <div className="finish-stat">
                        <label htmlFor="user-satisfaction">User Satisfaction</label>
                        <progress id="user-satisfaction" value={stats.userSatisfaction} min="0" max="100" />
                        <span>{stats.userSatisfaction}%</span>
                        <span className="finish-stat-change">{statChanges.userSatisfaction}</span>
                    </div>
                    <div className="finish-stat">
                        <label htmlFor="user-traffic">User Traffic</label>
                        <progress id="user-traffic" value={stats.userTraffic} min="0" max="100" />
                        <span>{stats.userTraffic}%</span>
                        <span className="finish-stat-change">{statChanges.userTraffic}</span>
                    </div>
                </div>
            </div>

            <Link to="/" onClick={() => game.resetGame()}>Play Again?</Link>
        </div>
    )
}

export default Finish;