import { db } from "../../../db";
import { sessions } from "$lib/server/storeSession.js";
import { json, type RequestHandler } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ cookies }) => {
    try {
        const sessionID: string = cookies.get('session_id') as string;
        let user = sessions.get(sessionID);

        if(user){
            let request = db.prepare(`SELECT cart.id, cart.user_id, cart.product_id, cart.quantity, products.price, products.name
                FROM cart
                JOIN products ON cart.product_id = products.id
                WHERE cart.user_id = ?`).all(user.id);
            return json({success: true, data: request});
        } else{
            throw new Error(`Вы не авторизованы!`);
        }

    } catch (err) {
        console.error('Ошибка в /api/getCart:', err);
        const msg = err instanceof Error ? err.message : 'Ошибка сервера';
        return json({ success: false, message: msg }, { status: 500 });
    }
};