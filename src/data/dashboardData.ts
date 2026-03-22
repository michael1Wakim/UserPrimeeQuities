export const overviewStats = [
  {
    id: 1,
    label: "Deposit",
    value: "$34,123.27",
    change: 1.29,
    trend: "up" as const,
    sparkline: [20, 25, 22, 28, 32, 30, 34, 35]
  },
  {
    id: 2,
    label: "Withdrawals",
    value: "$2,968.67",
    change: 1.29,
    trend: "up" as const,
    sparkline: [15, 18, 16, 20, 22, 24, 25, 28]
  },
  {
    id: 3,
    label: "Total Close PNL",
    value: "$34,123.27",
    change: -1.29,
    trend: "down" as const,
    sparkline: [35, 32, 30, 28, 25, 27, 30, 32]
  },
  {
    id: 4,
    label: "Floating PNL",
    value: "$2,968.67",
    change: 1.29,
    trend: "up" as const,
    sparkline: [10, 15, 12, 18, 20, 22, 25, 28]
  }
];

export const topWinners = [
  { id: "ACC001", name: "LOREM IPSUM", pnl: 90 },
  { id: "ACC002", name: "LOREM IPSUM", pnl: 70 },
  { id: "ACC003", name: "LOREM IPSUM", pnl: 30 },
  { id: "ACC004", name: "LOREM IPSUM", pnl: 60 },
  { id: "ACC005", name: "LOREM IPSUM", pnl: 60 },
  { id: "ACC006", name: "LOREM IPSUM", pnl: 90 },
  { id: "ACC007", name: "LOREM IPSUM", pnl: 70 },
  { id: "ACC008", name: "LOREM IPSUM", pnl: 30 },
  { id: "ACC009", name: "LOREM IPSUM", pnl: 60 },
  { id: "ACC010", name: "LOREM IPSUM", pnl: 60 }
];

export const topLosers = [
  { id: "ACC101", name: "LOREM IPSUM", pnl: -90 },
  { id: "ACC102", name: "LOREM IPSUM", pnl: -70 },
  { id: "ACC103", name: "LOREM IPSUM", pnl: -30 },
  { id: "ACC104", name: "LOREM IPSUM", pnl: -60 },
  { id: "ACC105", name: "LOREM IPSUM", pnl: -60 },
  { id: "ACC106", name: "LOREM IPSUM", pnl: -90 },
  { id: "ACC107", name: "LOREM IPSUM", pnl: -70 },
  { id: "ACC108", name: "LOREM IPSUM", pnl: -30 },
  { id: "ACC109", name: "LOREM IPSUM", pnl: -60 },
  { id: "ACC110", name: "LOREM IPSUM", pnl: -60 }
];

export const exposureData = [
  { name: "TEXT", value1: 45, value2: 30 },
  { name: "TEXT", value1: 65, value2: 45 },
  { name: "TEXT", value1: 40, value2: 55 },
  { name: "TEXT", value1: 80, value2: 35 },
  { name: "TEXT", value1: 55, value2: 60 },
  { name: "TEXT", value1: 70, value2: 40 },
  { name: "TEXT", value1: 45, value2: 50 }
];

export const tradeStats = {
  totalTrade: { percentage: 79, value: "$5,220.00", change: 9.64 },
  totalTradePerHour: { percentage: 52, value: "$8,192.00", change: -5.13 }
};

export const latencyAccounts = [
  {
    loginId: "7JSKBBZX",
    abuses: "8:52",
    vpsAsn: "12589",
    vpsLocation: "AMSTERDAM",
    risk: "HIGH" as const
  },
  {
    loginId: "A3BSDD85",
    abuses: "8:84",
    vpsAsn: "12346",
    vpsLocation: "FRANKFURT",
    risk: "MEDIUM" as const
  },
  {
    loginId: "K9PLMN2X",
    abuses: "3:21",
    vpsAsn: "45678",
    vpsLocation: "LONDON",
    risk: "LOW" as const
  }
];

export const hedgingData = {
  summary: {
    totalAccounts: 5,
    avgTimeDiff: "46 s",
    mostHedged: "EURUSD",
    riskScore: "Moderate"
  },
  hedgingTable: [
    {
      login: "19912",
      instrument: "EURUSD",
      buyTime: "1.09.59",
      buyVolume: "1.00",
      sellTime: "1.10.50",
      sellVolume: "1.10.50",
      time: 51,
      level: "MODERATE" as const
    },
    {
      login: "19991",
      instrument: "EURUSD",
      buyTime: "1.09.59",
      buyVolume: "1.00",
      sellTime: "1.10.50",
      sellVolume: "1.10.50",
      time: 51,
      level: "MODERATE" as const
    }
  ],
  interAccountTable: [
    {
      accountA: "19912",
      accountB: "19992",
      instrument: "EURUSD",
      aTrade: "BUY",
      bTrade: "SELL",
      timeDiff: "32s",
      volumeMatch: "100%",
      hedgeScore: "HIGH" as const
    },
    {
      accountA: "19991",
      accountB: "13698",
      instrument: "EURUSD",
      aTrade: "SELL",
      bTrade: "BUY",
      timeDiff: "45s",
      volumeMatch: "92%",
      hedgeScore: "MEDIUM" as const
    }
  ]
};

export const performanceData = {
  summary: {
    riskyAccounts: 128,
    avgProfitability: "32%",
    maxProfitability: "71%"
  },
  accounts: [
    {
      accountId: "0012",
      deposits: "$55,000",
      pnl: "$36,870",
      profitability: "67%",
      riskScore: "HIGH" as const,
      routing: "A-BOOK"
    },
    {
      accountId: "0013",
      deposits: "$45,000",
      pnl: "$28,350",
      profitability: "63%",
      riskScore: "HIGH" as const,
      routing: "A-BOOK"
    },
    {
      accountId: "0014",
      deposits: "$38,000",
      pnl: "$22,800",
      profitability: "60%",
      riskScore: "MEDIUM" as const,
      routing: "B-BOOK"
    },
    {
      accountId: "0015",
      deposits: "$62,000",
      pnl: "$41,540",
      profitability: "67%",
      riskScore: "HIGH" as const,
      routing: "A-BOOK"
    }
  ]
};

export const scalingData = {
  microDuration: [
    { loginId: "19941", instrument: "EURUSD", type: "SELL", trades: 23 },
    { loginId: "19482", instrument: "GBPUSD", type: "BUY", trades: 22 },
    { loginId: "18273", instrument: "USDJPY", type: "SELL", trades: 18 },
    { loginId: "17654", instrument: "EURJPY", type: "BUY", trades: 15 }
  ],
  scalpTiming: [
    { ticketNumber: 1, openDate: "22", endDate: "30", riskScale: 90 },
    { ticketNumber: 2, openDate: "22", endDate: "30", riskScale: 10 }
  ]
};

export const devicesData = {
  suspiciousIPs: [
    {
      ip: "192.168.1.50",
      accounts: 45,
      location: "UNITED KINGDOM",
      type: "RESIDENTIAL",
      risk: "HIGH" as const
    },
    {
      ip: "192.168.1.51",
      accounts: 32,
      location: "UNITED KINGDOM",
      type: "RESIDENTIAL",
      risk: "LOW" as const
    },
    {
      ip: "192.168.1.52",
      accounts: 28,
      location: "GERMANY",
      type: "VPS",
      risk: "HIGH" as const
    },
    {
      ip: "192.168.1.53",
      accounts: 15,
      location: "NETHERLANDS",
      type: "RESIDENTIAL",
      risk: "LOW" as const
    },
    {
      ip: "192.168.1.54",
      accounts: 22,
      location: "FRANCE",
      type: "DATACENTER",
      risk: "HIGH" as const
    },
    {
      ip: "192.168.1.55",
      accounts: 18,
      location: "SPAIN",
      type: "RESIDENTIAL",
      risk: "LOW" as const
    }
  ],
  devices: [
    { deviceId: "DEV001", accounts: 45, os: "WINDOWS" },
    { deviceId: "DEV002", accounts: 32, os: "ANDROID" },
    { deviceId: "DEV003", accounts: 28, os: "macOS" },
    { deviceId: "DEV004", accounts: 15, os: "IOS" },
    { deviceId: "DEV005", accounts: 22, os: "ANDROID" },
    { deviceId: "DEV006", accounts: 18, os: "macOS" }
  ]
};

export const menuItems = [
  { id: "home", label: "Home", icon: "/public/Home Icon.svg" },
  {
    id: "live-dashboard",
    label: "Live Dashboard",
    icon: "/public/Live Dashboard - Burger Menu - Icon.svg"
  },
  {
    id: "latency",
    label: "Latency",
    icon: "/public/Latency - Burger Menu - Icon.svg"
  },
  {
    id: "hedging",
    label: "Hedging",
    icon: "/public/Hedging - Burger Menu - Icon.svg"
  },
  {
    id: "performance",
    label: "Performance",
    icon: "/public/Performance  - Burger Menu - Icon.svg"
  },
  {
    id: "scalping",
    label: "Scalping",
    icon: "/public/Scalping  - Burger Menu - Icon.svg"
  },
  {
    id: "devices",
    label: "Devices & IP",
    icon: "/public/Devices & IPs - Burger Menu - Icon.svg"
  }
];

export const bottomMenuItems = [
  { id: "subscription", label: "Subscription", icon: "CreditCard" },
  { id: "settings", label: "Settings", icon: "Settings" }
];
