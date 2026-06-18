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
            let query: object = db.prepare(`SELECT * FROM products WHERE id = ?`).get(data.id) as object;
            if(query.quantity >= 0){
                let newQuery = db.prepare(`UPDATE products SET quantity = quantity + ? WHERE id = ?`).run(data.quantity, data.id);
            }
            let checkQuery = db.prepare(`SELECT quantity FROM products WHERE id = ?`).get(data.id);
            if(checkQuery.quantity < 0){
                let newQuery = db.prepare(`UPDATE products
                    SET quantity = 0
                    WHERE id = ?`).run(data.id);
            }
            return json({success: true});
        }
    } catch(e){
        console.error(e);
        // Возвращаем понятное сообщение об ошибке
        const msg = e instanceof Error ? e.message : 'Ошибка сервера';
        return json({ success: false, message: msg }, { status: 500 });
    }
}