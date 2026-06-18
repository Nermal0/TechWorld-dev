import { db } from "../../../db";
import { sessions } from "$lib/server/storeSession.js";
import { json, type RequestHandler } from "@sveltejs/kit";

export async function POST({cookies, request}){
    try {
        const sessionID: string = cookies.get('session_id') as string;
        let user = sessions.get(sessionID);

        if(user){
            let data = await request.json();
            if(data.request){
                let checkQuery = db.prepare(`SELECT p.id, p.quantity AS products_quantity, c.quantity AS cart_quantity
                    FROM products p
                    JOIN cart c ON p.id = c.product_id
                    WHERE c.user_id = ?`).all(user.id);
                let cartProductsStatus = checkQuery.every((element)=> element.products_quantity >= element.cart_quantity);
                if(cartProductsStatus){
                    db.prepare(`UPDATE products
                                SET quantity = quantity - (
                                SELECT COALESCE(SUM(c.quantity), 0)
                                FROM cart c
                                WHERE c.product_id = products.id
                                AND c.user_id = ?);`).run(user.id);

                    db.prepare(`DELETE FROM cart WHERE user_id = ?`).run(user.id);
                } else{
                    db.prepare(`DELETE FROM cart WHERE user_id = ?`).run(user.id);
                    return json({success: false, message: `Некоторые товары закончились.`});
                }
            }
            return json({success: true});
        } else{
            throw new Error(`Ошибка работы корзины!`);
        }

    } catch (err) {
        console.error('Ошибка в /api/getCart:', err);
        const msg = err instanceof Error ? err.message : 'Ошибка сервера';
        return json({ success: false, message: msg }, { status: 500 });
    }
}