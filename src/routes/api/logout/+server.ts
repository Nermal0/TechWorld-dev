import { sessions } from "$lib/server/storeSession";
import { json } from "@sveltejs/kit";

export async function POST({cookies}){
    const sessionID = cookies.get('session_id');
    if(sessionID){
        sessions.delete(sessionID);
        cookies.delete('session_id', {path: '/'});
    }
    return json({success: true});
}