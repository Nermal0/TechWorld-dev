import { db } from "../../../db";
import { sessions } from "$lib/server/storeSession";
import { json } from "@sveltejs/kit";
import { color } from "bun";
export async function POST({cookies, request}){
    try{
        let sessionID: string = cookies.get('session_id') as string;
        let user = sessions.get(sessionID);
        
        if(!sessionID || !user){
            throw new Error(`Ошибка: пользователь не авторизован!`);
        } else{
            let user_id = user.id;
            let {id} = await request.json();
            let checkQuery = db.prepare(`SELECT quantity FROM products WHERE id = ?`).get(id);
            let cartQuery = db.prepare(`SELECT quantity FROM cart WHERE user_id = ? AND product_id = ?`).get(user_id, id);
            if(checkQuery.quantity > (cartQuery?.quantity ?? 0)){
                let query = db.prepare(`INSERT INTO cart (user_id, product_id, quantity) VALUES
                (?, ?, 1)
                ON CONFLICT (user_id, product_id)
                DO UPDATE SET quantity = quantity + 1;`).run(user_id, id);
                return json({success: true});
            } else{
                return json({success: false, message: 'Превышен лимит количества товара!'});
            }
        }
    } catch(e){
        console.error(e);
        // Возвращаем понятное сообщение об ошибке
        const msg = e instanceof Error ? e.message : 'Ошибка сервера';
        return json({ success: false, message: msg }, { status: 500 });
    }
}