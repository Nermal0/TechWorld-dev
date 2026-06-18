import { db } from "../../../db";
import { sessions } from "$lib/server/storeSession";
import { json } from "@sveltejs/kit";

export async function POST({cookies, request}){
    try{
        let sessionID: string = cookies.get('session_id') as string;
        let user = sessions.get(sessionID);
        if(!sessionID || !user || user.role !== 'admin'){
            throw new Error(`Доступ запрещён!`);
        } else{
            let data = await request.json();
            let query = db.prepare(`UPDATE products SET is_available = CASE WHEN is_available = 1 THEN 0 ELSE 1 END WHERE id = ?`).run(data.id);
            return json({success: true});
        }
    } catch(e){
        console.error(e);
        // Возвращаем понятное сообщение об ошибке
        const msg = e instanceof Error ? e.message : 'Ошибка сервера';
        return json({ success: false, message: msg }, { status: 500 });
    }
}