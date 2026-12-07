const scenarios = [
    {
        title: 'Meeting 1',
        departmentMessages: {
            finance: { message: 'Revenue has fallen for the second consecutive quarter. We need to find new ways to bring in money or reduce our operating costs.', time: '8:42 am' },
            investorRelations: { message: 'Several shareholders have raised concerns about our declining revenue. The board will expect a clear plan to turn things around.', time: '9:16 am' },
            product: { message: 'We\'ve been holding back on several product improvements to control spending. I think continued cuts will make it harder to keep users around.', time: '10:03 am' },
            marketing: { message: 'Our current audience isn\'t generating enough revenue to support our growth targets. We should look at new advertising partnerships and ways to reach more users.', time: '11:27 am' },
        },
        text: 'Revenue has been declining for two consecutive quarters. Investors are beginning to question the company\'s business model, and the finance department warns that current revenue streams may not be sustainable. What will be your first choice as CEO?',
        choices: [
            {
                label: 'Invest in Advanced Ad Targeting',
                effects: {
                    revenue: -10,
                    investorTrust: 15,
                    userSatisfaction: -5,
                    userTraffic: 0,
                },
            },
            {
                label: 'Increase Monetization',
                effects: {
                    revenue: 15,
                    investorTrust: 5,
                    userSatisfaction: -15,
                    userTraffic: -10,
                },
            },
            {
                label: 'Introduce a Premium Subscription',
                effects: {
                    revenue: 10,
                    investorTrust: 0,
                    userSatisfaction: -5,
                    userTraffic: -10,
                },
            },
            {
                label: 'Reduce Operating Costs',
                effects: {
                    revenue: 5,
                    investorTrust: -10,
                    userSatisfaction: 5,
                    userTraffic: -5,
                },
            },
        ],
    },
    {
        title: 'Meeting 2',
        departmentMessages: {
            finance: { message: 'The advertiser\'s offer is considerably higher than what we\'re currently earning from these partnerships. I\'d recommend taking a closer look before we turn it down.', time: '8:55 am' },
            investorRelations: { message: 'The board will want to know why we\'re passing up such a lucrative offer. At the same time, we need to be careful about the kind of risks we\'re taking.', time: '9:38 am' },
            product: { message: 'Sharing more user data could create problems down the line. If we\'re going to pursue this, I\'d prefer we invest in our own analytics tools first.', time: '10:44 am' },
            marketing: { message: 'Advertisers want more detailed audience information, and some are looking at competitors who can provide it. We risk losing their business if we can\'t keep up.', time: '11:52 am' },
        },
        text: 'Major advertisers are requesting more detailed information about users to improve their campaign performance. They are willing to pay us significantly more for access to these insights, but the company must decide how much user data it is willing to give away.',
        choices: [
            {
                label: 'Sell Detailed User Insights',
                effects: {
                    revenue: 15,
                    investorTrust: 10,
                    userSatisfaction: -15,
                    userTraffic: -10,
                },
            },
            {
                label: 'Develop Internal Analytics Tools',
                effects: {
                    revenue: -10,
                    investorTrust: 10,
                    userSatisfaction: -5,
                    userTraffic: 5,
                },
            },
            {
                label: 'Offer Anonymized Data',
                effects: {
                    revenue: 5,
                    investorTrust: 5,
                    userSatisfaction: -5,
                    userTraffic: -10,
                },
            },
            {
                label: 'Reject the Proposal',
                effects: {
                    revenue: -10,
                    investorTrust: -15,
                    userSatisfaction: 15,
                    userTraffic: 5,
                },
            },
        ],
    },
    {
        title: 'Meeting 3',
        departmentMessages: {
            finance: { message: 'Our user acquisition costs are rising, but the number of new sign-ups hasn\'t kept pace. We need to be more careful about where we\'re spending our marketing budget.', time: '8:31 am' },
            investorRelations: { message: 'Investors have started asking why our user numbers have plateaued. We need to show that we still have room to grow.', time: '9:24 am' },
            product: { message: 'We\'re putting a lot of effort into attracting new users, but not enough into keeping existing ones. I\'d like to see more resources go toward improving the platform.', time: '10:17 am' },
            marketing: { message: 'Our campaigns aren\'t bringing in enough new users. We should consider expanding into new markets or giving existing users a reason to invite their friends.', time: '11:08 am' },
        },
        text: 'The platform is struggling to attract new users. Existing users are still active, but growth has slowed considerably. The marketing department proposes several ways to expand the platform\'s reach.',
        choices: [
            {
                label: 'Launch an Aggressive Marketing Campaign',
                effects: {
                    revenue: -15,
                    investorTrust: -5,
                    userSatisfaction: 5,
                    userTraffic: 15,
                },
            },
            {
                label: 'Introduce Referral Incentives',
                effects: {
                    revenue: -10,
                    investorTrust: 5,
                    userSatisfaction: -5,
                    userTraffic: 10,
                },
            },
            {
                label: 'Expand Into New Markets',
                effects: {
                    revenue: 10,
                    investorTrust: -10,
                    userSatisfaction: -5,
                    userTraffic: 5,
                },
            },
            {
                label: 'Focus on Existing Users',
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
        departmentMessages: {
            finance: { message: 'Users are spending less time on the platform, and that\'s affecting our advertising revenue. We need to address this before advertisers start pulling their budgets.', time: '8:47 am' },
            investorRelations: { message: 'The latest engagement figures aren\'t what shareholders want to see. The board is expecting us to explain how we plan to reverse the decline.', time: '9:52 am' },
            product: { message: 'We\'ve noticed users aren\'t finding as much content worth coming back for. We should look at improving recommendations and content discovery before other changes.', time: '10:36 am' },
            marketing: { message: "Advertisers are beginning to ask questions about our declining engagement numbers. We need to give them a reason to keep investing in the platform.", time: '11:41 am' },
        },
        text: 'The latest analytics report shows that users are spending less time on the platform. Advertisers are concerned about declining engagement, and the company risks losing advertising revenue. The product team believes the platform needs a major change.',
        choices: [
            {
                label: 'Optimize the Recommendation Algorithm',
                effects: {
                    revenue: 5,
                    investorTrust: 10,
                    userSatisfaction: -10,
                    userTraffic: -5,
                },
            },
            {
                label: 'Improve User Content Discovery',
                effects: {
                    revenue: -5,
                    investorTrust: -5,
                    userSatisfaction: 10,
                    userTraffic: 5,
                },
            },
            {
                label: 'Introduce Engagement Rewards',
                effects: {
                    revenue: -5,
                    investorTrust: 5,
                    userSatisfaction: -10,
                    userTraffic: 15,
                },
            },
            {
                label: 'Invest in Platform Improvements',
                effects: {
                    revenue: -10,
                    investorTrust: -15,
                    userSatisfaction: 15,
                    userTraffic: 5,
                },
            },
        ],
    },
    {
        title: 'Meeting 5',
        departmentMessages: {
            finance: { message: "Our competitor is attracting advertisers we used to work with. We need to decide whether it's worth spending more to catch up or finding another way to compete.", time: '8:19 am' },
            investorRelations: { message: "Shareholders are concerned about losing our position in the market. They're expecting management to make a move rather than wait for things to get worse.", time: '9:47 am' },
            product: { message: "The competitor has been releasing features that our users have been asking us for. We should focus on what we're missing instead of just copying everything they do.", time: '10:29 am' },
            marketing: { message: "Their brand is getting more attention, and we're starting to lose ground. We need to give users and advertisers a reason to choose us.", time: '11:33 am' },
        },
        text: 'A competing platform has launched several successful features and is attracting both possible new users and advertisers. Investors want the company to respond before it begins to loses its position in the market.',
        choices: [
            {
                label: 'Copy the Competitor\'s Strategy',
                effects: {
                    revenue: 10,
                    investorTrust: -5,
                    userSatisfaction: -10,
                    userTraffic: 5,
                },
            },
            {
                label: 'Invest in Unique Features',
                effects: {
                    revenue: -10,
                    investorTrust: -5,
                    userSatisfaction: 10,
                    userTraffic: 5,
                },
            },
            {
                label: 'Acquire a Smaller Platform',
                effects: {
                    revenue: -15,
                    investorTrust: 15,
                    userSatisfaction: -5,
                    userTraffic: 10,
                },
            },
            {
                label: 'Form an Advertising Partnership',
                effects: {
                    revenue: 5,
                    investorTrust: 15,
                    userSatisfaction: -15,
                    userTraffic: -5,
                },
            },
        ],
    },
    {
        title: 'Meeting 6',
        departmentMessages: {
            finance: { message: "Complaints about tracking and advertising are becoming harder to ignore. We should consider whether the revenue is worth the risk of losing users and advertisers.", time: '8:36 am' },
            investorRelations: { message: "Shareholders are asking how we're handling the recent backlash. We need to make sure our response doesn't create even more uncertainty.", time: '9:13 am' },
            product: { message: "We're getting more complaints about how user data is collected and used. I think we need to give users more control over their information.", time: '10:58 am' },
            marketing: { message: "The negative coverage is starting to affect how people see the company. A public statement alone won't fix this if our actual practices don't change.", time: '11:22 am' },
        },
        text: 'User complaints about tracking, advertising, and recent platform changes are increasing. Public criticism is growing, and some users are beginning to leave due to lack of trust. The company must decide how to respond to them.',
        choices: [
            {
                label: 'Introduce Greater Transparency',
                effects: {
                    revenue: -10,
                    investorTrust: 10,
                    userSatisfaction: 10,
                    userTraffic: -10,
                },
            },
            {
                label: 'Reduce Tracking and Advertising',
                effects: {
                    revenue: -15,
                    investorTrust: -10,
                    userSatisfaction: 15,
                    userTraffic: 10,
                },
            },
            {
                label: 'Launch a Public Relations Campaign',
                effects: {
                    revenue: -10,
                    investorTrust: 10,
                    userSatisfaction: 5,
                    userTraffic: -5,
                },
            },
            {
                label: 'Maintain Current Practices & Wait',
                effects: {
                    revenue: 10,
                    investorTrust: 10,
                    userSatisfaction: -15,
                    userTraffic: -10,
                },
            },
        ],
    },
    {
        title: 'Meeting 7',
        departmentMessages: {
            finance: { message: "The board wants faster growth, but expanding too quickly could put pressure on our finances. We need to decide how much we're willing to spend to get there.", time: '8:28 am' },
            investorRelations: { message: "Some of our larger shareholders are getting impatient with the current pace. They're looking for a more ambitious plan for the next few quarters.", time: '9:59 am' },
            product: { message: "We've already delayed several development projects to meet our financial targets. If we keep doing that, we'll eventually fall behind.", time: '10:41 am' },
            marketing: { message: "We have opportunities to reach new audiences, but our current budget limits what we can do. More investment would let us push into new markets.", time: '11:16 am' },
        },
        text: 'The company has grown steadily, but investors are dissatisfied with its pace and expecting more. They are demanding a more ambitious strategy and questioning whether management is making enough progress.',
        choices: [
            {
                label: 'Pursue Aggressive Infrastructure Expansion',
                effects: {
                    revenue: -15,
                    investorTrust: 15,
                    userSatisfaction: -10,
                    userTraffic: 10,
                },
            },
            {
                label: 'Maximize Monetization of Short-Term Profits',
                effects: {revenue: 15  ,
                    investorTrust: 5,
                    userSatisfaction: -10,
                    userTraffic: -5,},
            },
            {
                label: 'Invest in Long-Term Product Development',
                effects: {revenue: -10,
                    investorTrust: -15,
                    userSatisfaction: 15,
                    userTraffic: 5,},
            },
            {
                label: 'Prioritize Dividends and Financial Returns',
                effects: {revenue: 10,
                    investorTrust: 5,
                    userSatisfaction: -5,
                    userTraffic: -10,},
            },
        ],
    },
    {
        title: 'Meeting 8',
        departmentMessages: {
            finance: { message: "Advertising has been our main source of income for years, but relying on it so heavily makes us vulnerable. We should consider whether it's time to diversify.", time: '8:51 am' },
            investorRelations: { message: "The board wants to know what kind of company we're trying to build. We need a direction that shareholders can actually commit to.", time: '9:32 am' },
            product: { message: "We've spent years making decisions based on engagement and growth targets. I'd like the next phase of development to focus more on what users actually want.", time: '10:12 am' },
            marketing: { message: "Whatever direction we choose will change how people see this company. We need to be clear about what we're offering users and advertisers going forward.", time: '11:49 am' },
        },
        text: 'After several quarters of difficult decisions, the company has reached an important turning point. Some departments believe the current business model is working, while others warn that continued reliance on advertising and user data could create long-term problems. The board asks management to define the company\'s future direction.',
        choices: [
            {
                label: 'Focus on Advertising and Data Collection',
                effects: {revenue: -10,
                    investorTrust: 15,
                    userSatisfaction: -15,
                    userTraffic: -5,},
            },
            {
                label: 'Transition Towards Subscriptions For Revenue',
                effects: {revenue: 10,
                    investorTrust: 5,
                    userSatisfaction: -10,
                    userTraffic: -15,},
            },
            {
                label: 'Commit to a User-Centric Model',
                effects: {revenue: -10,
                    investorTrust: -15,
                    userSatisfaction: 15,
                    userTraffic: 5,},
            },
            {
                label: 'Pursued a Balanced Model',
                effects: {revenue: 10,
                    investorTrust: -10,
                    userSatisfaction: 5,
                    userTraffic: -10,},
            },
        ],
    },
]

export default scenarios
