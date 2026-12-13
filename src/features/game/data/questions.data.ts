import type { Question } from "../types";

export const ROUNDS = 5;

export const QUESTIONS_RELATIONSHIPS_AND_DATING: Question[] = [
    {
        prompt: "How many people have ever been on a date?",
        labels: ["Yes", "No"],
        answer: [880, 120],
    },
    {
        prompt: "How many people have ever been in love?",
        labels: ["Yes", "No"],
        answer: [880, 120],
    },
    {
        prompt: "How many people have ever had sex?",
        labels: ["Yes", "No"],
        answer: [870, 130],
    },
    {
        prompt: "How many people have ever been in a romantic relationship?",
        labels: ["Yes", "No"],
        answer: [860, 140],
    },
    {
        prompt: "How many people have been told 'I love you' by a romantic interest?",
        labels: ["Yes", "No"],
        answer: [830, 170],
    },
    {
        prompt: "How many people have told a romantic interest 'I love you'?",
        labels: ["Yes", "No"],
        answer: [820, 180],
    },
    {
        prompt: "How many people have ever broken up with someone?",
        labels: ["Yes", "No"],
        answer: [770, 230],
    },
    {
        prompt: "How many people have ever been dumped?",
        labels: ["Yes", "No"],
        answer: [740, 260],
    },
    {
        prompt: "How many people have ever been in an open or polyamorous relationship?",
        labels: ["Yes", "No"],
        answer: [90, 910],
    },
    {
        prompt: "How many people have ever attended couples counseling?",
        labels: ["Yes", "No"],
        answer: [180, 820],
    },
];

export const QUESTIONS_HABITS_GUILTY_PLEASURES: Question[] = [
    {
        prompt: "How many people admit to procrastinating so much that they want to change it?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [560, 410, 30],
    },
    {
        prompt: "How many people wish they were less lazy?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [430, 530, 40],
    },
    {
        prompt: "How many people wish they were less messy?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [360, 620, 20],
    },
    {
        prompt: "How many people want to stop eating too much?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [470, 500, 30],
    },
    {
        prompt: "How many people admit to gossiping as a bad habit?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [243, 727, 30],
    },
    {
        prompt: "How many people want to stop biting their nails?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [320, 650, 30],
    },
    {
        prompt: "How many people wish they exercised more?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [650, 320, 30],
    },
    {
        prompt: "How many people admit to spending too much money?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [460, 510, 30],
    },
    {
        prompt: "How many people wish they were better at saving money?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [616, 344, 40],
    },
    {
        prompt: "How many people admit to staying up too late?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [490, 480, 30],
    },
    {
        prompt: "How many people wish they spent less time on their phones?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [330, 620, 50],
    },
    {
        prompt: "How many people admit to watching pornography as a habit they want to change?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [170, 770, 60],
    },
    {
        prompt: "How many people admit to picking their nose as a habit they want to change?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [263, 707, 30],
    },
    {
        prompt: "How many people want to stop lying?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [220, 750, 30],
    },
    {
        prompt: "How many people want to stop spending too much time on social media?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [340, 630, 30],
    },
];

export const QUESTIONS_TECH: Question[] = [
    {
        prompt: "How often do people use their phones while watching TV?",
        labels: ["Always", "Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [120, 330, 310, 150, 80, 10],
    },
    {
        prompt: "How often do people use their phones in the 10 minutes before sleeping?",
        labels: ["Always", "Often", "Sometimes", "Rarely", "Never", "Other"],
        answer: [210, 220, 230, 180, 130, 30],
    },
    {
        prompt: "How often do people check their phones within 10 minutes of waking up?",
        labels: ["Always", "Often", "Sometimes", "Rarely", "Never", "Other"],
        answer: [210, 240, 250, 180, 90, 30],
    },
    {
        prompt: "How often do people use social media?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [640, 200, 90, 70, 0],
    },
    {
        prompt: "How often do people shop online?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [460, 380, 120, 30, 10],
    },
    {
        prompt: "How often do people use music streaming services?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [445, 238, 119, 188, 10],
    },
    {
        prompt: "How often do people use online dating apps?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [30, 60, 120, 780, 10],
    },
    {
        prompt: "How often do people use food delivery apps?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [190, 210, 210, 380, 10],
    },
    {
        prompt: "How often do people use online gaming apps?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [260, 230, 190, 310, 10],
    },
    {
        prompt: "How often do people use search engines?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [720, 210, 30, 30, 10],
    },
    {
        prompt: "How often do people use online banking?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [590, 240, 70, 90, 10],
    },
    {
        prompt: "How often do people use weather apps?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [470, 330, 120, 70, 10],
    },
    {
        prompt: "How often do people read online news?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [430, 280, 160, 110, 20],
    },
    {
        prompt: "How often do people use video calling apps?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [160, 300, 250, 270, 20],
    },
    {
        prompt: "How often do people use AI chatbots?",
        labels: ["Often", "Sometimes", "Rarely", "Never", "Not sure"],
        answer: [140, 220, 270, 350, 20],
    },
];

export const QUESTIONS_CONFESSIONS: Question[] = [
    {
        prompt: "How many people wish they were less frequently late?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [260, 710, 30],
    },
    {
        prompt: "How many people want to stop cracking their knuckles?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [240, 730, 30],
    },
    {
        prompt: "How many people wish they consumed less caffeine?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [390, 580, 30],
    },
    {
        prompt: "How many people want to get better at responding to messages?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [250, 720, 30],
    },
    {
        prompt: "How many people consider snoring a bad habit they want to change?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [320, 640, 40],
    },
    {
        prompt: "How many people wish they would stop speeding?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [210, 760, 30],
    },
    {
        prompt: "How many people want to swear less?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [340, 620, 40],
    },
    {
        prompt: "How many people admit to burping as a habit they want to change?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [200, 760, 40],
    },
    {
        prompt: "How many people wish they watched less television?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [376, 594, 30],
    },
    {
        prompt: "How many people wish they worked less?",
        labels: ["Yes", "No", "Prefer not to say"],
        answer: [360, 610, 30],
    },
];

export const QUESTIONS: Question[] = [
    ...QUESTIONS_CONFESSIONS,
    ...QUESTIONS_HABITS_GUILTY_PLEASURES,
    ...QUESTIONS_RELATIONSHIPS_AND_DATING,
    ...QUESTIONS_TECH,
]