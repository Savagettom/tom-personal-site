// Everything the site says lives in this file.
// Text is either a plain string or { zh, en }. Dates are ISO (YYYY-MM-DD).
// Leave `end` as null for something still running.

import utopiaImg from "./assets/images/utopia-group.jpg";
import tmtbotImg from "./assets/images/tmtbot-ui.jpg";
import shanghaiImg from "./assets/images/shanghai-ai-audience.jpg";
import karpoImg from "./assets/images/karpo-street.jpg";
import cecImg from "./assets/images/cec-tom-speaking.jpg";
import lunchboxImg from "./assets/images/instant-bite-lunchbox.jpg";
import kickoffImg from "./assets/images/cec-fall-kickoff.jpg";
import polloImg from "./assets/images/cec-pollo-workshop.jpg";
import winstonImg from "./assets/images/cec-winston-ma.jpg";
import geminiImg from "./assets/images/cec-gemini-buildathon.jpg";
import portraitImg from "./assets/images/portrait.webp";
import karpoLogo from "./assets/logos/karpo.svg";
import cecLogo from "./assets/logos/cec.png";
import etnaLogo from "./assets/logos/etna.png";
import houxueLogo from "./assets/logos/houxue.png";
import fosunLogo from "./assets/logos/fosun-rz.png";

export const links = {
  xhs: "https://xhslink.com/m/5y3LHhUI6d",
  linkedin: "https://www.linkedin.com/in/tomwang111",
  email: "fw2433@nyu.edu",
  cec: "https://cec.ventures",
  cecEvents: "https://luma.com/cecevents",
  repo: "https://github.com/Savagettom/tom-personal-site",
};

export const profile = {
  name: "Tom Wang",
  nameZh: "王富永",
  portrait: portraitImg,
  headline: {
    zh: "做过产品，做过投资，现在回到一线。",
    en: "Built products, worked in venture, now back to building.",
  },
  bio: {
    zh: "我在纽约带 Karpo 的增长，也是 CEC 的主席，一个 2,000 多人的华人创业者社群。之前在厚雪资本、Etna Labs 和复星做过早期投资和研究。",
    en: "I lead New York growth for Karpo and run CEC, a founder community of 2,000+. Before that I worked on early-stage investing and research at HouXue Capital, Etna Labs and Fosun.",
  },
};

// The two tracks on the timeline. `row` stacks overlapping bars.
export const tracks = [
  {
    id: "karpo",
    track: "build",
    row: 1,
    start: "2026-09-01",
    end: null,
    short: "Karpo",
    logo: karpoLogo,
    title: "Karpo",
    org: "MachinePulse",
    role: { zh: "纽约增长负责人", en: "Founding Growth Lead, New York" },
    status: "active",
    blurb: {
      zh: "MachinePulse 做的 Personal AI，帮人发现去处、做计划、和朋友出门。我从零搭起它在纽约的存在：校园大使、社群合作和线下活动。",
      en: "Personal AI from MachinePulse that helps people find places, make plans and get out with friends. I built its New York presence from zero: campus ambassadors, community partnerships and local activations.",
    },
    image: { src: karpoImg, alt: { zh: "Tom 穿着 Karpo 的 T 恤在街头举着海报做地推", en: "Tom in a Karpo T-shirt holding up posters at a street activation" } },
  },
  {
    id: "cec",
    track: "build",
    row: 0,
    start: "2026-06-01",
    end: null,
    short: "CEC",
    logo: cecLogo,
    title: "CEC",
    org: { zh: "华人创业者社群", en: "Chinese Entrepreneurs Community" },
    role: { zh: "主席", en: "President" },
    status: "active",
    blurb: {
      zh: "纽约的华人创业者社群，2,000 多名成员，连接学生 Builder、创始人、Operator 和投资人。我在 2026 年接手，重建了执行团队，现在每月办两场以上活动。",
      en: "A New York founder community of 2,000+ connecting student builders, founders, operators and investors. I took it over in 2026, rebuilt the team, and we now run two or more events a month.",
    },
    link: { href: "https://cec.ventures", label: "cec.ventures" },
    image: { src: cecImg, alt: { zh: "Tom 在 NYU Leslie eLab 的 CEC 活动上讲话", en: "Tom speaking at a CEC event at NYU Leslie eLab" } },
  },
  {
    id: "stealth",
    track: "build",
    row: 2,
    start: "2026-02-01",
    end: "2026-12-31",
    short: { zh: "未公开", en: "Stealth" },
    mark: "?",
    title: { zh: "一个还没公开的项目", en: "Stealth startup" },
    role: { zh: "创始人", en: "Founder" },
    status: "stealth",
    blurb: {
      zh: "暂时还不能说。",
      en: "Not public yet.",
    },
  },
  {
    id: "tmtbot",
    track: "build",
    row: 1,
    start: "2025-08-01",
    end: "2026-01-31",
    short: "TMT Bot",
    mark: "T",
    title: "TMT Bot",
    role: { zh: "联合创始人、CEO", en: "Cofounder, CEO" },
    status: "exited",
    blurb: {
      zh: "面向学生和早期职业人群的 AI 金融市场学习与研究平台，也是 AI 投行面试辅导工具。",
      en: "An AI learning and research platform that helps students and early-career people get better at market research, investment analysis and interviews.",
    },
    facts: [{ zh: "上线后很快有 500 多名种子用户", en: "500+ seed users soon after launch" }],
    image: { src: tmtbotImg, alt: { zh: "TMT Bot 产品界面", en: "TMT Bot product interface" } },
  },
  {
    id: "utopia",
    track: "build",
    row: 0,
    start: "2025-01-01",
    end: "2025-12-31",
    short: "Utopia",
    mark: "U",
    title: "Utopia Network",
    role: { zh: "创始人", en: "Founder" },
    status: "exited",
    blurb: {
      zh: "在美国中部三个城市运营的线下社交网络。找到非一线城市大学生的社交需求，用活动策划、本地 Operator 和社群分发，把它做成可以复购的产品。",
      en: "A regional offline social network across three US cities. We found the social needs of students outside the big coastal cities and turned them into a product people came back to, through curated events, local operators and community distribution.",
    },
    image: { src: utopiaImg, alt: { zh: "Utopia Network 线下活动合影", en: "Group photo at a Utopia Network event" } },
  },
  {
    id: "fosun",
    track: "invest",
    row: 0,
    start: "2026-05-13",
    end: "2026-08-31",
    periodLabel: "2026.05-2026.08",
    short: { zh: "复星", en: "Fosun" },
    logo: fosunLogo,
    title: { zh: "复星锐正资本", en: "Fosun RZ Capital" },
    role: { zh: "投资", en: "Investor" },
    blurb: {
      zh: "复星的全球 VC 平台。我覆盖 AI 软件与硬件、AR 眼镜供应链、AI 可穿戴、新消费、eVTOL 和出海机会。",
      en: "Fosun's global VC platform. I covered AI software and hardware, the AR glasses supply chain, AI wearables, new consumption, eVTOL and global expansion.",
    },
  },
  {
    id: "etna",
    track: "invest",
    row: 0,
    start: "2026-03-01",
    end: "2026-05-12",
    periodLabel: "2026.03-2026.05",
    short: "Etna",
    logo: etnaLogo,
    title: "Etna Labs",
    role: { zh: "研究员", en: "Researcher" },
    blurb: {
      zh: "以前沿研究为根的 AI 投资平台。我在纽约研究 AI 原生公司，主要对象是 YC W26 整个 batch。",
      en: "An AI-focused investment platform rooted in frontier research. In New York I researched AI-native companies, mainly the entire YC W26 batch.",
    },
  },
  {
    id: "houxue",
    track: "invest",
    row: 0,
    start: "2025-09-01",
    end: "2026-01-31",
    short: { zh: "厚雪", en: "HouXue" },
    logo: houxueLogo,
    title: { zh: "厚雪资本", en: "HouXue Capital" },
    role: { zh: "投资", en: "Investor" },
    blurb: {
      zh: "上海的前沿科技基金。我做项目搜寻、尽调、专家访谈和自下而上的行业研究，重点看 AR 硬件、MicroLED、光波导、eVTOL 和 AI Infra。",
      en: "A Shanghai fund focused on frontier technology. I worked across sourcing, diligence, expert interviews and bottom-up market research, with a focus on AR hardware, MicroLED, optical waveguides, eVTOL and AI infra.",
    },
    facts: [
      { zh: "访谈 30 多位行业专家", en: "Interviewed 30+ industry experts" },
      { zh: "写了 80 多页行业深度研究", en: "Wrote 80+ pages of industry research" },
      { zh: "参与两笔 AR 上游技术项目的投资工作", en: "Worked on two AR upstream technology deals" },
    ],
  },
];

export const events = [
  {
    id: "ev-shanghai",
    date: "2026-06-05",
    title: { zh: "上海 AI 青年超级交流会", en: "Shanghai AI Youth Mixer" },
    place: { zh: "上海外滩", en: "The Bund, Shanghai" },
    blurb: {
      zh: "我独立发起并组织的一场交流会，面向青年创始人、投资人和 AI 从业者。分享、Demo 和真实对接放在同一个晚上。",
      en: "A gathering I started and organised on my own for young founders, investors and people working in AI, with talks, demos and real introductions in one evening.",
    },
    facts: [
      { zh: "200 多人到场", en: "200+ people in the room" },
      { zh: "14 个项目上台 Demo", en: "14 teams demoed on stage" },
    ],
    image: { src: shanghaiImg, alt: { zh: "上海 AI 青年超级交流会现场观众", en: "The audience at the Shanghai AI Youth Mixer" } },
  },
  {
    id: "ev-kickoff",
    date: "2026-09-11",
    title: { zh: "CEC 秋季 Kickoff", en: "CEC Fall Kickoff" },
    place: { zh: "纽约", en: "New York" },
    blurb: {
      zh: "接手 CEC 之后的第一场新学期活动。",
      en: "The first event of the semester after I took over CEC.",
    },
    link: { href: "https://luma.com/bn01dfqv", label: { zh: "Luma 活动页", en: "Event page on Luma" } },
    image: { src: kickoffImg, alt: { zh: "CEC 2026 秋季 Kickoff 的团队合影", en: "The team at the CEC Fall 2026 Kickoff" } },
  },
  {
    id: "ev-pollo",
    date: "2026-10-09",
    title: { zh: "One Minute in New York：CEC × Pollo AI", en: "One Minute in New York: CEC × Pollo AI" },
    place: { zh: "纽约", en: "New York" },
    blurb: {
      zh: "和 Pollo AI 团队一起办的 AI 影像创作 workshop，讲角色一致性、电影感叙事和怎么做出好看的 AI 画面。",
      en: "An AI filmmaking workshop with the Pollo AI team on character consistency, cinematic storytelling and making compelling AI visuals.",
    },
    link: { href: "https://luma.com/qlk0srhq", label: { zh: "Luma 活动页", en: "Event page on Luma" } },
    image: { src: polloImg, alt: { zh: "Pollo AI workshop 现场，观众在看大屏幕上的演示", en: "The audience at the Pollo AI workshop watching a demo on screen" } },
  },
  {
    id: "ev-gtm",
    date: "2026-10-13",
    title: { zh: "Founder GTM Mixer：从想法到第一批用户", en: "Founder GTM Mixer: From Idea to First Users" },
    place: { zh: "纽约 Corgi Cafe", en: "Corgi Cafe, New York" },
    blurb: {
      zh: "和 Aident AI 等几家一起办的创始人交流夜，聊怎么验证想法、找到第一批用户、选对获客渠道。",
      en: "A founder evening co-hosted with Aident AI and others, on validating an idea, finding first users and picking channels.",
    },
    facts: [{ zh: "69 人报名", en: "69 signed up" }],
    link: { href: "https://luma.com/nyc-gtm-mixer", label: { zh: "Luma 活动页", en: "Event page on Luma" } },
  },
  {
    id: "ev-winston",
    date: "2026-11-06",
    title: { zh: "Winston Ma《Who Owns AI?》新书对谈", en: "Winston Ma on Who Owns AI?" },
    place: { zh: "NYU Leslie eLab", en: "NYU Leslie eLab" },
    blurb: {
      zh: "和 NYU 法学院兼职教授 Winston Ma 聊主权资本怎么塑造 AI，以及 AI 创造的财富归谁。",
      en: "A book talk with Winston Ma, adjunct professor at NYU School of Law, on how sovereign capital is shaping AI and who will own the wealth it creates.",
    },
    link: { href: "https://luma.com/29mmkvic", label: { zh: "Luma 活动页", en: "Event page on Luma" } },
    image: { src: winstonImg, alt: { zh: "Winston Ma 在 CEC 的活动上分享", en: "Winston Ma speaking at the CEC event" } },
  },
  {
    id: "ev-gemini",
    date: "2026-11-06",
    title: { zh: "CEC × Google Gemini：AI Workshop 和 Mini Buildathon", en: "CEC × Google Gemini: AI Workshop & Mini Buildathon" },
    place: { zh: "NYU Leslie eLab", en: "NYU Leslie eLab" },
    blurb: {
      zh: "一个下午的动手 workshop：用 Gemini 搭工作流、做产品原型，最后现场 Demo 评奖。",
      en: "A hands-on afternoon: building workflows and product prototypes with Gemini, then a live showcase with awards.",
    },
    facts: [
      { zh: "约 40 人参加", en: "Around 40 participants" },
      { zh: "6 个项目现场 Demo", en: "6 projects demoed" },
    ],
    link: { href: "https://luma.com/1lbty2g9", label: { zh: "Luma 活动页", en: "Event page on Luma" } },
    image: { src: geminiImg, alt: { zh: "Gemini workshop 现场的两台电脑，屏幕上写着 Idea to prototype, in one afternoon", en: "Two laptops at the Gemini workshop, one reading Idea to prototype, in one afternoon" } },
  },
  {
    id: "ev-openai",
    date: "2026-11-13",
    title: { zh: "CEC × OpenAI Student Collective：用 ChatGPT 做品牌", en: "CEC × OpenAI Student Collective: Build Your Brand with ChatGPT" },
    place: { zh: "NYU Leslie eLab", en: "NYU Leslie eLab" },
    blurb: {
      zh: "和 NYU 的 OpenAI Student Collective 合办的 90 分钟动手课：用 ChatGPT 把一个创业想法变成品牌定位和一套上线文案。",
      en: "A 90-minute hands-on session with the OpenAI Student Collective at NYU: turning a business idea into brand positioning and launch copy with ChatGPT.",
    },
    facts: [{ zh: "65 人报名", en: "65 signed up" }],
    link: { href: "https://luma.com/w932ywh4", label: { zh: "Luma 活动页", en: "Event page on Luma" } },
  },
  {
    id: "ev-genai",
    date: "2026-11-18",
    title: { zh: "Gen AI Show：泡沫还是开端？", en: "Gen AI Show: Bubble or beginning?" },
    place: { zh: "线上", en: "Online" },
    blurb: {
      zh: "一场线上对谈，嘉宾是 Gen 的首席 AI 与创新官 Howie Xu。从 AI 公司的估值聊起，谈到模型经济学、基础设施和长期商业价值。",
      en: "An online conversation with Howie Xu, Chief AI & Innovation Officer at Gen, starting from AI company valuations and moving through model economics, infrastructure and long-term commercial value.",
    },
    facts: [{ zh: "76 人报名", en: "76 signed up" }],
    link: { href: "https://luma.com/hi1y19a2", label: { zh: "Luma 活动页", en: "Event page on Luma" } },
  },
  {
    id: "ev-saturday",
    date: "2026-12-04",
    title: { zh: "CEC × Karpo：周六谁来安排？", en: "CEC × Karpo: Who’s Planning Saturday?" },
    place: { zh: "NYU Leslie eLab", en: "NYU Leslie eLab" },
    blurb: {
      zh: "一场小范围午餐会。大家聊挑餐厅、约朋友这些日常决定，我现场演示 Karpo 会怎么处理其中一个，再把反馈带回产品团队。",
      en: "A small-group lunch. People talked through everyday decisions like picking a restaurant or making plans with friends; I demoed how Karpo would handle one and took the feedback back to the product team.",
    },
    link: { href: "https://luma.com/hvpzudq4", label: { zh: "Luma 活动页", en: "Event page on Luma" } },
  },
  {
    id: "ev-manus",
    date: "2026-12-11",
    title: { zh: "Manus Fellow：下午茶对决", en: "Manus Fellow Event: Tea Time Showdown" },
    place: { zh: "纽约华盛顿广场附近", en: "Near Washington Square, New York" },
    blurb: {
      zh: "和 Manus Fellow NYC 合办。大家分组用 Manus 选一家华盛顿广场附近的下午茶，上台讲方案、投票，赢的方案当场去吃。",
      en: "Co-hosted with Manus Fellow NYC. Small teams use Manus to pick an afternoon tea spot near Washington Square, pitch their plan and vote; the winning plan happens right away.",
    },
    link: { href: "https://luma.com/xle15mzd", label: { zh: "Luma 活动页", en: "Event page on Luma" } },
  },
];

export const writing = [
  {
    id: "wr-personal-ai",
    date: "2026-11-06",
    title: "Personal AI，不应该只是一位秘书",
    venue: { zh: "CEC Insights，NYUCEC 公众号", en: "CEC Insights, NYUCEC WeChat account (in Chinese)" },
    blurb: {
      zh: "Personal AI 不该默认用户是个忙碌的 CEO。它更该做的是理解你的品味，再帮你把品味往外扩。",
      en: "Personal AI shouldn't assume its user is a busy CEO. Its real job is to understand your taste and then widen it.",
    },
  },
  {
    id: "wr-vc-media",
    date: "2026-12-03",
    title: "Venture capital is becoming a media business",
    venue: { zh: "LinkedIn，英文", en: "LinkedIn" },
    blurb: {
      zh: "创投正在长成 MCN 的逻辑：创始人经营公开身份，基金经营内容和分发，两边都把注意力导向产品。",
      en: "Venture is growing the logic of a creator agency: founders build a public identity, funds build content and distribution, and both point that attention at the product.",
    },
    link: { href: "https://www.linkedin.com/in/tomwang111/recent-activity/all/", label: { zh: "在 LinkedIn 上读", en: "Read on LinkedIn" } },
  },
];

// Before 2025. These sit at the far left of the "building" track, in a
// compressed zone with no dates: `segment` 0 is middle school, 1 is high school.
export const earlier = [
  {
    id: "pre-sneakers",
    segment: 0,
    when: { zh: "初中", en: "Middle school" },
    short: { zh: "倒卖球鞋", en: "Sneakers" },
    mark: { zh: "鞋", en: "S" },
    title: { zh: "倒卖球鞋", en: "Reselling sneakers" },
    sub: { zh: "被校长约谈", en: "Got called into the principal's office" },
    blurb: {
      zh: "发现纽约和上海两个市场的供需不对等，开始倒卖球鞋，一直做到被校长约谈。第一次理解信息差、定价和点对点分发。",
      en: "I spotted a supply gap between New York and Shanghai and started reselling sneakers, until the principal called me in for a talk. My first lesson in information asymmetry, pricing and peer-to-peer distribution.",
    },
  },
  {
    id: "pre-bite",
    segment: 1,
    when: { zh: "高中", en: "High school" },
    short: { zh: "卖盒饭", en: "Lunches" },
    mark: { zh: "饭", en: "L" },
    title: { zh: "Instant Bite：在学校卖盒饭", en: "Instant Bite: selling lunch boxes at school" },
    sub: { zh: "后来当选学生会秘书长", en: "Later elected student council secretary" },
    blurb: {
      zh: "做了 Instant Bite，在学校卖盒饭，打破了原来的垄断。我也靠这个被选上了学生会秘书长。",
      en: "I started Instant Bite and sold lunch boxes at school, breaking the existing monopoly. It also got me elected secretary of the student council.",
    },
    facts: [{ zh: "最高时，全年级近三分之一的人每天在吃我的盒饭", en: "At the peak, nearly a third of my grade ate my lunch boxes every day" }],
    image: { src: lunchboxImg, alt: { zh: "一份 Instant Bite 的盒饭，照片上写着 Free market defender", en: "An Instant Bite lunch box, captioned Free market defender" } },
  },
];

export const smallBuilds = [
  {
    name: "WhipSignal",
    what: { zh: "美股异动解释器", en: "Explains unusual moves in US stocks" },
    href: "https://github.com/Savagettom/Whipsignal",
  },
  {
    name: "Date Tonight",
    what: { zh: "城市约会地点决策工具", en: "Picks a date spot in your city" },
    href: "https://github.com/Savagettom/date-tonight",
  },
  {
    name: "Connection Desk",
    what: { zh: "关系管理原型", en: "A relationship manager prototype" },
  },
];

export const places = [
  {
    id: "shanghai",
    name: { zh: "上海", en: "Shanghai" },
    note: {
      zh: "在上海美国学校读完高中，后来回来做投资，也办了 200 多人的交流会。",
      en: "High school at Shanghai American School. Later I came back to work in venture and ran a 200+ person mixer.",
    },
  },
  {
    id: "cleveland",
    name: { zh: "克利夫兰", en: "Cleveland" },
    note: {
      zh: "大一在凯斯西储读书。后来的 Utopia，做的就是中部城市大学生的线下社交。",
      en: "Freshman year at Case Western. Utopia later served students in Midwest cities like this one.",
    },
  },
  {
    id: "newyork",
    name: { zh: "纽约", en: "New York" },
    note: {
      zh: "现在在这里：NYU、CEC 和 Karpo。",
      en: "Where I am now: NYU, CEC and Karpo.",
    },
  },
];

export const now = {
  city: { zh: "纽约", en: "New York" },
  lines: [
    { zh: "带 Karpo 在纽约的增长", en: "Growing Karpo in New York" },
    { zh: "办 CEC 的活动，带团队", en: "Running CEC events and its team" },
    { zh: "在 NYU 读经济", en: "Studying economics at NYU" },
  ],
};

export const about = {
  text: {
    zh: "为什么同时做投资、产品和社区？因为这三件事训练的是同一种能力：发现真实需求，组织资源，把模糊的信号变成可以验证的行动。",
    en: "Why investing, products and community at once? Because all three train the same skill: finding real demand, organising resources, and turning a vague signal into something you can test.",
  },
  education: [
    { what: { zh: "纽约大学，经济学本科", en: "New York University, BA Economics" }, when: "2024-2027" },
    { what: { zh: "大一在凯斯西储商学院读金融和会计", en: "Freshman year at Case Western Reserve's business school, studying finance and accounting" } },
    { what: { zh: "上海美国学校", en: "Shanghai American School" }, when: "2020-2023" },
  ],
};

export const ui = {
  skip: { zh: "跳到主要内容", en: "Skip to main content" },
  langButton: { zh: "EN", en: "中文" },
  langLabel: { zh: "Switch to English", en: "切换到中文" },
  timelineHint: { zh: "点任意一段看详情", en: "Select any bar or dot for details" },
  build: { zh: "自己做", en: "Building" },
  invest: { zh: "做投资", en: "Investing" },
  events: { zh: "活动", en: "Events" },
  writing: { zh: "文章", en: "Writing" },
  now: { zh: "现在", en: "now" },
  status: {
    active: { zh: "进行中", en: "Active" },
    exited: { zh: "已退出", en: "Exited" },
    stealth: { zh: "未公开", en: "Stealth" },
  },
  kinds: {
    build: { zh: "自己做", en: "Building" },
    invest: { zh: "做投资", en: "Investing" },
    event: { zh: "活动", en: "Event" },
    writing: { zh: "文章", en: "Writing" },
    earlier: { zh: "更早", en: "Earlier" },
  },
  smallBuilds: { zh: "还做过的小东西", en: "Smaller builds" },
  lately: { zh: "最近", en: "Lately" },
  nowIn: { zh: "此刻的纽约", en: "Right now in New York" },
  latestEvent: { zh: "最近一场活动", en: "Latest event" },
  nextEvent: { zh: "下一场活动", en: "Next event" },
  upcoming: { zh: "即将举办", en: "Upcoming" },
  allEvents: { zh: "CEC 的全部活动", en: "All CEC events" },
  footprint: { zh: "足迹", en: "Footprint" },
  writingTitle: { zh: "写的东西", en: "Writing" },
  xhs: { zh: "小红书 @野蛮人Tom", en: "Xiaohongshu @野蛮人Tom" },
  xhsNote: { zh: "更短、更日常的内容在小红书。", en: "Shorter, more everyday posts are on Xiaohongshu (in Chinese)." },
  aboutTitle: { zh: "关于", en: "About" },
  contactTitle: { zh: "找我聊", en: "Get in touch" },
  contactText: {
    zh: "聊 AI、早期项目、纽约的创业生态，或者约杯咖啡。",
    en: "Happy to talk about AI, early-stage companies and the New York startup scene, or just grab a coffee.",
  },
  email: { zh: "邮箱", en: "Email" },
  source: { zh: "这个网站的代码", en: "Source for this site" },
  viewOnTimeline: { zh: "在时间线上看", en: "Show on the timeline" },
};
