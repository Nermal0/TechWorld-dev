'use strict';
import { db } from "../../../db"; // Проверьте, что путь ведет к вашему файлу db.ts
import { sessions } from "$lib/server/storeSession.js";
import { json, type RequestHandler } from "@sveltejs/kit";


export const GET: RequestHandler = async ({ cookies }) => {
    try {
        const sessionID = cookies.get('session_id');
        let data;

        if (sessionID) {
            const user = sessions.get(sessionID);
            
            // Если пользователь админ — показываем всё
            if (user && user.role === 'admin') {
                data = db.query(`SELECT * FROM products`).all();
            } 
            // Если пользователь НЕ админ или сессия невалидна — показываем только доступные
            else {
                data = db.query(`SELECT * FROM products WHERE is_available = 1`).all();
            }
        } 
        // Если куки нет вообще (гость)
        else {
            data = db.query(`SELECT * FROM products WHERE is_available = 1`).all();
        }

        // Всегда возвращаем успешный ответ, даже если data = []
        return json({ success: true, data: data });

    } catch (err) {
        console.error('Ошибка в /api/products:', err);
        const msg = err instanceof Error ? err.message : 'Ошибка сервера';
        return json({ success: false, message: msg }, { status: 500 });
    }
};
