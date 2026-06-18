import { db } from "../../../db";
import { sessions } from "$lib/server/storeSession";
import { json } from "@sveltejs/kit";

export async function POST({cookies, request}){
    try{
        let sessionID: string = cookies.get('session_id') as string;
        let user = sessions.get(sessionID);
        if(!sessionID || !user){
            throw new Error(`Ошибка: пользователь не авторизован!`);
        } else{
            let user_id = user.id;
            let data = await request.json();
            let checkQuery = db.prepare(`SELECT quantity FROM products WHERE id = ?`).get(data.id);
            let cartQuery = db.prepare(`SELECT quantity FROM cart WHERE user_id = ? AND product_id = ?`).get(user_id, data.id);
            if(checkQuery.quantity > (cartQuery?.quantity ?? 0)){
                let quantity: object = db.prepare(`SELECT quantity FROM cart WHERE user_id = ? AND product_id = ?`).get(user_id, data.id) as object;
                if(quantity.quantity > 0){
                    let query = db.prepare(`UPDATE cart
                        SET quantity = quantity + ?
                        WHERE user_id = ? AND product_id = ?`).run(data.quantity, user_id, data.id);   
                }
                let newQuantity = db.prepare(`SELECT quantity FROM cart WHERE user_id = ? AND product_id = ?`).get(user_id, data.id);
                if(newQuantity.quantity <= 0){
                    let query = db.prepare(`DELETE FROM cart
                        WHERE user_id = ? AND product_id = ?`).run(user_id, data.id);
                }
                return json({success: true});
            } else{
                return json({success: false, message: `Превышен лимит количества товара!`});
            }
            
        }
    } catch(e){
        console.error(e);
        // Возвращаем понятное сообщение об ошибке
        const msg = e instanceof Error ? e.message : 'Ошибка сервера';
        return json({ success: false, message: msg }, { status: 500 });
    }
}