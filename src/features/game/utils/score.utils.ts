import { TOTAL } from "@utils";
import type { Round } from "../types";

export interface Tier{
    label: string;
    min: number;
    color: string;
}

export const TIERS: Tier[] = [
    { label: "Perfect", min: 0.99, color: "var(--slice-3)" },
    { label: "Almost Perfect", min: 0.9, color: "var(--slice-1)" },
    { label: "Great", min: 0.7, color: "var(--slice-3)" },
    { label: "Good", min: 0.5, color: "var(--slice-3)" },
    { label: "Average", min: 0.36, color: "var(--slice-2)" },
    { label: "Poor", min: 0.2, color: "var(--slice-4)" },
    { label: "Terrible", min: 0, color: "var(--slice-1)" },
];

// 0 (nothing in common) to 1000 (exact match).
export function scoreGuess(guess: number[], answer: number[]){
    const gap = guess.reduce((sum, value, i) => sum + Math.abs(value - answer[i]), 0);
    return Math.round(TOTAL * (1 - gap / (2 * TOTAL)) ** 3);
}

export function roundScore(round: Round){
    return round.score ?? scoreGuess(round.guess, round.question.answer);
}

export function totalScore(history: Round[]){
    return history.reduce((sum, round) => sum + roundScore(round), 0);
}

export function tierFor(score: number){
    const fraction = score / TOTAL;
    return TIERS.find(tier => fraction >= tier.min) ?? TIERS[TIERS.length - 1];
}

export interface Miss{
    size: number;
    label: string;
    under: boolean;
    round: Round;
}

export function biggestMiss(history: Round[]){
    let miss: Miss | null = null;

    for(const round of history){
        round.question.answer.forEach((actual, i) => {
            const gap = actual - round.guess[i];

            if(Math.abs(gap) > (miss?.size ?? 0)){
                miss = { size: Math.abs(gap), label: round.question.labels[i], under: gap > 0, round };
            }
        });
    }

    return miss as Miss | null;
}
