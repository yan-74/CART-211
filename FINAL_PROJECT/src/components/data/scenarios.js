const scenarios = [
    {
        title: 'Meeting 1',
        text: 'Revenue has been declining for two consecutive quarters. Investors are beginning to question the company\'s business model, and the finance department warns that current revenue streams may not be sustainable. What will be your first choice as CEO?',
        choices: [
            {
                label: 'Invest in Advanced Ad Targeting',
                description: 'Improve advertising technology to attract higher-paying advertisers. Revenue may take time to improve, but investors see future potential.',
                effects: {
                    revenue: -5,
                    investorTrust: 15,
                    userSatisfaction: 0,
                    userTraffic: 0,
                },
            },
            {
                label: 'Increase Monetization',
                description: 'Introduce more frequent ads and additional sponsored content to generate immediate revenue.',
                effects: {
                    revenue: 15,
                    investorTrust: 5,
                    userSatisfaction: -15,
                    userTraffic: -5,
                },
            },
            {
                label: 'Introduce a Premium Subscription',
                description: ' — Offer an ad-free experience and exclusive features for paying users.',
                effects: {
                    revenue: 10,
                    investorTrust: 5,
                    userSatisfaction: -5,
                    userTraffic: -10,
                },
            },
            {
                label: 'Reduce Operating Costs',
                description: 'Cut expenses and delay non-essential projects to improve profitability without changing the platform experience.',
                effects: {
                    revenue: 5,
                    investorTrust: -10,
                    userSatisfaction: 5,
                    userTraffic: 0,
                },
            },
        ],
    },
    {
        title: 'Meeting 2',
        text: 'Major advertisers are requesting more detailed information about users to improve their campaign performance. They are willing to pay us significantly more for access to these insights, but the company must decide how much user data it is willing to give away.',
        choices: [
            {
                label: 'Sell Detailed User Insights',
                description: 'Give advertisers access to more detailed behavioural data.',
                effects: {
                    revenue: 15,
                    investorTrust: 10,
                    userSatisfaction: -15,
                    userTraffic: -5,
                },
            },
            {
                label: 'Develop Internal Analytics',
                description: 'Invest in analytics tools to improve advertising performance without directly sharing identifiable user information.',
                effects: {
                    revenue: -5,
                    investorTrust: 10,
                    userSatisfaction: 0,
                    userTraffic: 5,
                },
            },
            {
                label: 'Offer Anonymized Data',
                description: 'Provide advertisers with aggregated user trends and insights.',
                effects: {
                    revenue: 5,
                    investorTrust: 5,
                    userSatisfaction: -5,
                    userTraffic: -5,
                },
            },
            {
                label: 'Reject the Proposal',
                description: 'Refuse the partnership and focus on other sources of revenue.',
                effects: {
                    revenue: -10,
                    investorTrust: -15,
                    userSatisfaction: 10,
                    userTraffic: 5,
                },
            },
        ],
    },
    {
        title: 'Meeting 3',
        text: 'The platform is struggling to attract new users. Existing users are still active, but growth has slowed considerably. The marketing department proposes several ways to expand the platform\'s reach.',
        choices: [
            {
                label: 'Launch an Aggressive Marketing Campaign',
                description: 'Spend heavily on advertising and promotions to attract new users.',
                effects: {
                    revenue: -15,
                    investorTrust: 5,
                    userSatisfaction: 5,
                    userTraffic: 15,
                },
            },
            {
                label: 'Introduce Referral Incentives.',
                description: 'Reward existing users for bringing friends onto the platform',
                effects: {
                    revenue: -5,
                    investorTrust: 5,
                    userSatisfaction: -5,
                    userTraffic: 10,
                },
            },
            {
                label: 'Expand Into New Markets',
                description: 'Invest in adapting the platform for new regions and audiences.',
                effects: {
                    revenue: -10,
                    investorTrust: 10,
                    userSatisfaction: 0,
                    userTraffic: 10,
                },
            },
            {
                label: 'Focus on Existing Users',
                description: 'Invest in features and improvements that encourage current users to remain active.',
                effects: {
                    revenue: -5,
                    investorTrust: -5,
                    userSatisfaction: 15,
                    userTraffic: 5,
                },
            },
        ],
    },
    {
        title: 'Meeting 4',
        text: 'The latest analytics report shows that users are spending less time on the platform. Advertisers are concerned about declining engagement, and the company risks losing advertising revenue. The product team believes the platform needs a major change.',
        choices: [
            {
                label: 'Optimize the Recommendation Algorithm',
                description: 'Prioritize content predicted to keep users engaged for longer, even if it means showing content they would not normally seek out.',
                effects: {
                    revenue: 10,
                    investorTrust: 15,
                    userSatisfaction: -5,
                    userTraffic: 0,
                },
            },
            {
                label: 'Improve Content Discovery',
                description: 'Make it easier for users to find content that genuinely interests them.',
                effects: {
                    revenue: 5,
                    investorTrust: 0,
                    userSatisfaction: 5,
                    userTraffic: 5,
                },
            },
            {
                label: 'Introduce Engagement Rewards',
                description: 'Give users incentives to return frequently and interact with the platform.',
                effects: {
                    revenue: 0,
                    investorTrust: 5,
                    userSatisfaction: -5,
                    userTraffic: 15,
                },
            },
            {
                label: 'Redesign the Platform',
                description: 'Invest in usability and performance improvements, even if they do not immediately increase time spent.',
                effects: {
                    revenue: -10,
                    investorTrust: -5,
                    userSatisfaction: 15,
                    userTraffic: 5,
                },
            },
        ],
    },
    {
        title: 'Meeting 5',
        text: 'A competing platform has launched several successful features and is attracting both possible new users and advertisers. Investors want the company to respond before it begins to loses its position in the market.',
        choices: [
            {
                label: 'Copy the Competitor\'s Strategy',
                description: 'Adopt similar monetization and engagement techniques to compete directly.',
                effects: {
                    revenue: 5,
                    investorTrust: 10,
                    userSatisfaction: -10,
                    userTraffic: 0,
                },
            },
            {
                label: 'Invest in Unique Features',
                description: 'Differentiate the platform through original features and a better user experience.',
                effects: {
                    revenue: -10,
                    investorTrust: -5,
                    userSatisfaction: 15,
                    userTraffic: 5,
                },
            },
            {
                label: 'Acquire a Smaller Platform',
                description: 'Expand the company\'s audience and capabilities through an acquisition.',
                effects: {
                    revenue: -15,
                    investorTrust: 15,
                    userSatisfaction: 0,
                    userTraffic: 10,
                },
            },
            {
                label: 'Form an Advertising Partnership',
                description: 'Secure new advertisers and partnerships to strengthen the company\'s financial position.',
                effects: {
                    revenue: 15,
                    investorTrust: 10,
                    userSatisfaction: -10,
                    userTraffic: -5,
                },
            },
        ],
    },
    {
        title: 'Meeting 6',
        text: 'User complaints about tracking, advertising, and recent platform changes are increasing. Public criticism is growing, and some users are beginning to leave due to lack of trust. The company must decide how to respond to them.',
        choices: [
            {
                label: 'Introduce Greater Transparency',
                description: 'Improve advertising technology to attract higher-paying advertisers. Revenue may take time to improve, but investors see future potential.',
                effects: {
                    revenue: -10,
                    investorTrust: 15,
                    userSatisfaction: -5,
                    userTraffic: 5,
                },
            },
            {
                label: 'Reduce Tracking and Advertising',
                description: 'Limit data collection and reduce intrusive advertising, accepting a short-term financial cost.',
                effects: {
                    revenue: -10,
                    investorTrust: -15,
                    userSatisfaction: 15,
                    userTraffic: 10,
                },
            },
            {
                label: 'Launch a Public Relations Campaign',
                description: 'Spend money to improve the company\'s public image and reassure users.',
                effects: {
                    revenue: -10,
                    investorTrust: 10,
                    userSatisfaction: 10,
                    userTraffic: 0,
                },
            },
            {
                label: 'Maintain Current Practices',
                description: 'Avoid making changes that could disrupt profitable operations, and wait for criticism to settle.',
                effects: {
                    revenue: 10,
                    investorTrust: 15,
                    userSatisfaction: -15,
                    userTraffic: -10,
                },
            },
        ],
    },
    {
        title: 'Meeting 7',
        text: 'The company has grown steadily, but investors are dissatisfied with its pace and expecting more. They are demanding a more ambitious strategy and questioning whether management is making enough progress.',
        choices: [
            {
                label: 'Pursue Aggresive Expansion',
                description: 'Invest heavily in new markets, infrastructure, and user acquisition.',
                effects: {
                    revenue: -15,
                    investorTrust: 15,
                    userSatisfaction: 0,
                    userTraffic: 10,
                },
            },
            {
                label: 'Maximize Short-Term Profits',
                description: 'Prioritize monetization and reduce investment in long-term projects.',
                effects: {revenue: 15  ,
                    investorTrust: 10,
                    userSatisfaction: -10,
                    userTraffic: -5,},
            },
            {
                label: 'Invest in Long-Term Development',
                description: 'Focus on product improvements and sustainable business growth, even if results take time.',
                effects: {revenue: -10,
                    investorTrust: -10,
                    userSatisfaction: 15,
                    userTraffic: 5,},
            },
            {
                label: 'Return Profits to Investors',
                description: 'Prioritize dividends and financial returns instead of pursuing major expansion.',
                effects: {revenue: 10,
                    investorTrust: 5,
                    userSatisfaction: 0,
                    userTraffic: -5,},
            },
        ],
    },
    {
        title: 'Meeting 8',
        text: 'After several quarters of difficult decisions, the company has reached an important turning point. Some departments believe the current business model is working, while others warn that continued reliance on advertising and user data could create long-term problems. The board asks management to define the company\'s future direction.',
        choices: [
            {
                label: 'Double Down on Advertising',
                description: 'Make advertising and behavioural targeting the central pillars of the business.',
                effects: {revenue: -10,
                    investorTrust: 15,
                    userSatisfaction: -10,
                    userTraffic: 15,},
            },
            {
                label: 'Transition Towards Subscriptions',
                description: 'Reduce dependence on advertising by introducing paid services and premium features.',
                effects: {revenue: 15,
                    investorTrust: 10,
                    userSatisfaction: -15,
                    userTraffic: -10,},
            },
            {
                label: 'Build a Data-Driven Platform',
                description: 'Invest in analytics and personalization to improve the platform and create new commercial opportunities.',
                effects: {revenue: -5,
                    investorTrust: 5,
                    userSatisfaction: -5,
                    userTraffic: 5,},
            },
            {
                label: 'Pursued a Balanced Model',
                description: 'Diversify revenue streams while investing in user experience and responsible data practices.',
                effects: {revenue: 10,
                    investorTrust: -5,
                    userSatisfaction: 15,
                    userTraffic: -5,},
            },
        ],
    },
]

export default scenarios
