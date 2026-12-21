const MEMBER_KEY = "pc-member";

// Remembers (only in this browser) that a real account was signed in here. It decides whether an ended
// session is shown as "please sign in again" or quietly replaced by a new guest. It holds no secret.
export function setMember(isMember: boolean){
    try{
        if(isMember){
            localStorage.setItem(MEMBER_KEY, "1");
        }else{
            localStorage.removeItem(MEMBER_KEY);
        }
    }catch{
        // storage can be blocked; the app works without it
    }
}

export function isMember(){
    try{
        return localStorage.getItem(MEMBER_KEY) === "1";
    }catch{
        return false;
    }
}

// Only paths inside this site are followed after signing in, so a crafted link can't send people elsewhere
export function safeNext(value: string | null){
    return value && /^\/(?![/\\])[\w\-./@?=&%]*$/.test(value) ? value : "/";
}
