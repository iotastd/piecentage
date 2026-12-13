import type { Question } from "../types";

export const ROUNDS = 5;

export const QUESTIONS: Question[] = [
    {
        prompt: "What is the internet filled with?",
        labels: ["Humans", "Bots"],
        answer: [490, 510],
    },
    {
        prompt: "How many people use the internet?",
        labels: ["Online", "Offline"],
        answer: [680, 320],
    },
    {
        prompt: "How many people own a mobile phone?",
        labels: ["Own one", "Don't own one"],
        answer: [800, 200],
    },
    {
        prompt: "How is the world's population divided by age?",
        labels: ["0–14", "15–64", "65+"],
        answer: [247, 651, 102],
    },
    {
        prompt: "What religions do people around the world follow?",
        labels: ["Christian", "Muslim", "Unaffiliated", "Hindu", "Other"],
        answer: [288, 256, 242, 149, 65],
    },
    {
        prompt: "Where do people live around the world?",
        labels: ["Asia", "Africa", "Europe", "Latin America", "N. America", "Oceania"],
        answer: [589, 186, 91, 81, 47, 6],
    },
    {
        prompt: "Where do international migrants live?",
        labels: ["Europe & N. America", "Africa & W. Asia", "Asia", "Americas & Oceania"],
        answer: [510, 258, 141, 91],
    },
    {
        prompt: "Are international migrants mostly men or women?",
        labels: ["Men", "Women"],
        answer: [520, 480],
    },
    {
        prompt: "What's most of our garbage made of?",
        labels: ["Food & green", "Recyclables", "Other", "Rubber & wood"],
        answer: [440, 380, 140, 40],
    },
    {
        prompt: "What happens to plastic waste?",
        labels: ["Landfilled", "Incinerated", "Recycled", "Mismanaged"],
        answer: [500, 190, 90, 220],
    },
    {
        prompt: "Where does the world's energy come from?",
        labels: ["Oil", "Coal", "Gas", "Nuclear", "Hydro", "Renewables & biomass"],
        answer: [300, 280, 230, 50, 20, 120],
    },
    {
        prompt: "How is the world's electricity generated?",
        labels: ["Coal", "Gas", "Hydro", "Nuclear", "Wind & solar", "Other"],
        answer: [342, 222, 143, 89, 152, 52],
    },
    {
        prompt: "Where does most food waste come from?",
        labels: ["Households", "Food services", "Retail"],
        answer: [600, 280, 120],
    },
    {
        prompt: "How many people have electricity?",
        labels: ["Have access", "No access"],
        answer: [920, 80],
    },
    {
        prompt: "How do people cook around the world?",
        labels: ["Clean fuels", "Polluting fuels"],
        answer: [740, 260],
    },
    {
        prompt: "How many people live outside their birth country?",
        labels: ["Migrants", "Non-migrants"],
        answer: [37, 963],
    },
];