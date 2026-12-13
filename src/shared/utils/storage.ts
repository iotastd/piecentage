export function loadStorage(key: string): unknown{
    try{
        return JSON.parse(localStorage.getItem(key) ?? "null");
    }catch{
        return null;
    }
}

export function saveStorage(key: string, value: unknown){
    try{
        localStorage.setItem(key, JSON.stringify(value));
    }catch{
        // Storage can be unavailable (private mode, quota); the game still works without it.
    }
}
