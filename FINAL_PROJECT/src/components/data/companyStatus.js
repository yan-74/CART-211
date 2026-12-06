export function getCompanyOutlook(stats) {
  if (stats.revenue < 20) {
    return {
      title: "Financial Crisis",
      message: "Revenue is at a critical level. The company may struggle to cover its operating costs if this continues.",
      severity: "critical"
    };
  }

  if (stats.investorTrust < 20) {
    return {
      title: "Investor Fallout",
      message: "Investor confidence has reached a critical low. We may face severe pressure from shareholders and the board.",
      severity: "critical"
    };
  }

  if (stats.userSatisfaction < 20) {
    return {
      title: "Reputation Emergency",
      message: "Users are increasingly dissatisfied with the platform. Our current approach is actively driving people away.",
      severity: "critical"
    };
  }

  if (stats.userTraffic < 20) {
    return {
      title: "Dying Platform",
      message: "Traffic has dropped to a critical level. The platform is losing much of its audience, threatening its long-term viability.",
      severity: "critical"
    };
  }

  if (stats.revenue < 40) {
    return {
      title: "Financial Worries",
      message: "Revenue is falling below expectations. We may need to reconsider our current monetization strategy.",
      severity: "warning"
    };
  }

  if (stats.investorTrust < 40) {
    return {
      title: "Investor Concerns",
      message: "Investor confidence is weakening. Shareholders are beginning to question the company's direction.",
      severity: "warning"
    };
  }

  if (stats.userSatisfaction < 40) {
    return {
      title: "Reputation Troubles",
      message: "User satisfaction is declining. Complaints and negative feedback are becoming harder to ignore.",
      severity: "warning"
    };
  }

  if (stats.userTraffic < 40) {
    return {
      title: "Declining Engagement",
      message: "Platform traffic is declining. Fewer users are visiting, putting our growth and advertising reach at risk.",
      severity: "warning"
    };
  }

  return {
    title: "Stable Operations",
    message: "The company is maintaining steady performance across its departments.",
    severity: "normal"
  };
}

export function getDepartmentSeverities(stats) {
  const getSeverity = (value) => {
    if (value < 20) return "critical";
    if (value < 40) return "warning";
    return "normal";
  };

  return {
    finance: getSeverity(stats.revenue),
    investorRelations: getSeverity(stats.investorTrust),
    product: getSeverity(stats.userSatisfaction),
    marketing: getSeverity(stats.userTraffic)
  };
}