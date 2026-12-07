import './Dashboard.css'
import cautionImage from '../assets/caution.png'
import {
  getCompanyOutlook,
  getDepartmentSeverities,
} from './data/companyStatus.js'
/* CHART CODE REFERENCED FROM: https://github.com/reactchartjs/react-chartjs-2/blob/master/sandboxes/line/default/App.tsx */
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard({ stats, statsHistory, departmentMessages }) {
    /* get the company status based on the current stats */
    const companyStatus = getCompanyOutlook(stats)
    const departmentSeverities = getDepartmentSeverities(stats)
    const hasWarning = Object.values(departmentSeverities).some((severity) => severity === 'warning')
    const hasCritical = Object.values(departmentSeverities).some((severity) => severity === 'critical')

    /* chart settings and data */
    const chartData = {
        labels: statsHistory.map((point) => `M${point.scenario}`),
        datasets: [
            {
                label: 'Revenue',
                data: statsHistory.map((point) => point.revenue),
                borderColor: '#f5c542',
                backgroundColor: '#f5c542',
            },
            {
                label: 'Investor Trust',
                data: statsHistory.map((point) => point.investorTrust),
                borderColor: '#ff5d8f',
                backgroundColor: '#ff5d8f',
                tension: 0.3,
            },
            {
                label: 'User Satisfaction',
                data: statsHistory.map((point) => point.userSatisfaction),
                borderColor: '#aeb2ff',
                backgroundColor: '#aeb2ff',
                tension: 0.3,
            },
            {
                label: 'User Traffic',
                data: statsHistory.map((point) => point.userTraffic),
                borderColor: '#4de3ff',
                backgroundColor: '#4de3ff',
                tension: 0.3,
            },
        ],
    }

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            x: {
                ticks: {
                    color: '#263240',
                    font: {
                        family: 'VT323',
                        size: 20,
                    },
                },
                grid: {
                    color: 'rgba(38, 50, 64, 0.5)',
                },
            },
            y: {
                min: 0,
                max: 100,
                ticks: {
                    color: (context) => {
                        if (context.tick?.value === 40 && companyStatus.severity === 'warning') {
                            return '#b48600'
                        }
                        if (context.tick?.value === 20 && companyStatus.severity === 'critical') {
                            return '#c43f6b'
                        }
                        return '#263240'
                    },
                    font: (context) => ({
                        family: 'VT323',
                        size: 20,
                        weight: (
                            (context.tick?.value === 40 && companyStatus.severity === 'warning')
                            || (context.tick?.value === 20 && companyStatus.severity === 'critical')
                        ) ? 'bold' : 'normal',
                    }),
                },
                grid: {
                    color: 'rgba(38, 50, 64, 0.5)',
                },
            },
        },
    }

    const departments = [
        { key: 'finance', name: 'Finance' },
        { key: 'investorRelations', name: 'Investor Relations' },
        { key: 'product', name: 'Product' },
        { key: 'marketing', name: 'Marketing' },
    ]

    return (
        <div className={`dashboard${hasWarning ? ' dashboard_warning dashboard_glitch' : ''}${hasCritical ? ' dashboard_critical dashboard_critical_glitch' : ''}`}>
            <div className="dashboard-left">
                <div className="bar_chart">
                    <div className="dashboard_heading">
                        <p>COMPANY PERFORMANCE</p>
                        {hasCritical && <img src={cautionImage} alt="" aria-hidden="true" />}
                    </div>
                    <div className="stat">
                        <label htmlFor="revenue">Revenue</label>
                        <progress id="revenue" value={stats.revenue} min="0" max="100" />
                        <span className={`stat_${departmentSeverities.finance}`}>{stats.revenue}%</span>
                    </div>
                    <div className="stat">
                        <label htmlFor="investor-trust">Investor Trust</label>
                        <progress id="investor-trust" value={stats.investorTrust} min="0" max="100" />
                        <span className={`stat_${departmentSeverities.investorRelations}`}>{stats.investorTrust}%</span>
                    </div>
                    <div className="stat">
                        <label htmlFor="user-satisfaction">User Satisfaction</label>
                        <progress id="user-satisfaction" value={stats.userSatisfaction} min="0" max="100" />
                        <span className={`stat_${departmentSeverities.product}`}>{stats.userSatisfaction}%</span>
                    </div>
                    <div className="stat">
                        <label htmlFor="user-traffic">User Traffic</label>
                        <progress id="user-traffic" value={stats.userTraffic} min="0" max="100" />
                        <span className={`stat_${departmentSeverities.marketing}`}>{stats.userTraffic}%</span>
                    </div>
                </div>
                <hr></hr>
                <div className="line_chart">
                    <div className="dashboard_heading">
                        <p>PERFORMANCE HISTORY</p>
                        {hasCritical && <img src={cautionImage} alt="" aria-hidden="true" />}
                    </div>
                    <Line data={chartData} options={chartOptions} />
                </div>
                <hr id="bottom_divider"></hr>
            </div>
            <div className="dashboard-right">
                <div className="company_outlook">
                    <div className="dashboard_heading">
                        <p>COMPANY OUTLOOK</p>
                        {hasWarning && <img src={cautionImage} alt="" aria-hidden="true" />}
                        {hasCritical && <img src={cautionImage} alt="" aria-hidden="true" />}
                    </div>
                    <div className={`outlook_${companyStatus.severity}`} id="status_card">
                        <h3 className="status_text">Current Status: {companyStatus.title}</h3>
                        <p>{companyStatus.message}</p>
                    </div>
                </div>
                <hr></hr>
                <div className="message_board">
                    <div className="dashboard_heading">
                        <p>DEPARTMENT MESSAGES</p>
                        {hasCritical && <img src={cautionImage} alt="" aria-hidden="true" />}
                    </div>
                    {departments.map(({ key, name }) => (
                        <div
                            key={key}
                            className={`message_item department_${key}`}
                        >
                            <div className="message_header">
                                <h4>{name}</h4>
                                <p className="message_time">{departmentMessages[key]?.time}</p>
                            </div>
                            {departmentMessages[key] && (
                                <p>{departmentMessages[key].message}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Dashboard
