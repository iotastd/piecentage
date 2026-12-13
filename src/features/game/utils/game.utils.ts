import { shuffle, seededRandom, loadStorage, saveStorage } from "@utils";
import { QUESTIONS, ROUNDS } from "../data/questions.data";
import type { Game, GameMode, Question, Round } from "../types/game.types";
import { evenSplit, TOTAL } from "./pie.utils";

const BEST_KEY = "pc-best";

export function today(){
    return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
}

export function dailyKey(day: number){
    return `pc-day-${day}`;
}

export function loadBest(){
    const saved = loadStorage(BEST_KEY);
    return typeof saved === "number" && Number.isFinite(saved) && saved >= 0 && saved <= ROUNDS * TOTAL ? saved : 0;
}

export function saveBest(total: number){
    saveStorage(BEST_KEY, total);
}

export function freshRound(question: Question){
    return {
        values: evenSplit(question.labels.length),
        locks: Array<boolean>(question.labels.length).fill(false),
        done: false,
    };
}

function isGuess(guess: unknown, length: number): guess is number[]{
    return Array.isArray(guess)
        && guess.length === length
        && guess.every(value => Number.isInteger(value) && value >= 0)
        && guess.reduce((sum: number, value: number) => sum + value, 0) === TOTAL;
}

// Everyone gets the same questions on the same day.
function dailyDeck(day: number){
    return shuffle(QUESTIONS, seededRandom(day)).slice(0, ROUNDS);
}

function soloDeck(){
    return shuffle(QUESTIONS).slice(0, ROUNDS);
}

// Brings back a daily game that was already played (fully or partly) on this day.
function restoreDaily(game: Game){
    const saved = loadStorage(dailyKey(game.day));

    if(!Array.isArray(saved) || saved.length === 0 || saved.length > game.deck.length){
        return game;
    }

    if(!saved.every((guess, i) => isGuess(guess, game.deck[i].labels.length))){
        return game;
    }

    const history: Round[] = saved.map((guess, i) => ({ question: game.deck[i], guess }));
    const last = history[history.length - 1];

    return {
        ...game,
        history,
        round: history.length - 1,
        values: last.guess,
        locks: Array<boolean>(last.guess.length).fill(false),
        done: true,
        over: history.length === game.deck.length,
    };
}

export function createGame(mode: GameMode): Game{
    const day = today();
    const deck = mode === "daily" ? dailyDeck(day) : soloDeck();

    const game: Game = {
        mode,
        day,
        deck,
        round: 0,
        history: [],
        over: false,
        previousBest: 0,
        ...freshRound(deck[0]),
    };

    return mode === "daily" ? restoreDaily(game) : game;
}
