import type { Question } from "../types/game.types";

export const ROUNDS = 5;

export const QUESTIONS: Question[] = [
    {
        prompt: "How is the water on Earth split?",
        labels: ["Salt water", "Fresh water"],
        answer: [975, 25],
    },
    {
        prompt: "What is dry air made of, by volume?",
        labels: ["Oxygen", "Nitrogen", "Everything else"],
        answer: [209, 781, 10],
    },
    {
        prompt: "Where is Earth’s fresh water?",
        labels: ["Groundwater", "Ice and glaciers", "Surface and other"],
        answer: [301, 687, 12],
    },
    {
        prompt: "What covers Earth’s surface?",
        labels: ["Land", "Water"],
        answer: [290, 710],
    },
    {
        prompt: "What is your body made of, by mass?",
        labels: ["Carbon", "Oxygen", "Nitrogen", "Hydrogen", "Other"],
        answer: [185, 650, 32, 95, 38],
    },
    {
        prompt: "What is Earth’s crust made of, by mass?",
        labels: ["Aluminium", "Oxygen", "Iron", "Silicon", "Other"],
        answer: [82, 461, 56, 282, 119],
    },
    {
        prompt: "How is Earth’s land split by continent?",
        labels: ["Europe", "Asia", "South America", "Africa", "Antarctica", "North America", "Oceania"],
        answer: [68, 297, 120, 204, 94, 163, 54],
    },
    {
        prompt: "How is the planets’ total mass shared?",
        labels: ["Saturn", "Uranus", "Jupiter", "Neptune", "The four rocky planets"],
        answer: [213, 33, 712, 38, 4],
    },
];
