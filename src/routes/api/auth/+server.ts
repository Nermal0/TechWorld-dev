'use strict';
import { db } from "../../../db.js";
import { error, json, type RequestHandler } from "@sveltejs/kit";
import { sessions } from "$lib/server/storeSession.js";

interface UserFromDB {
    id: number;
    email: string;
    password: string;
    role: string;
}

export async function POST({request, cookies}){
    console.log("=== ЗАПРОС НА АВТОРИЗАЦИЮ ПОЛУЧЕН ===");
    try{
        let formData = await request.formData();

        let email = (formData.get('email') as string).trim().toLowerCase();
        let password = (formData.get('password') as string).trim();
        let type = formData.get('type') as string;

        console.log('Тип операции: ', type);
        if(email === '' || password === ''){
            return json({success: false, message: 'Пустые поля!'});
        } else{
            let checkQuery = db.prepare(`SELECT id, password, role from users WHERE email = ?`);
            let user = checkQuery.get(email) as UserFromDB;
            if(user){
                let isPasswordCorrect = await Bun.password.verify(password, user.password);
                if(isPasswordCorrect){
                    const sessionID = crypto.randomUUID();
                    sessions.set(sessionID, {
                        id: user.id, 
                        email: email, 
                        role: user.role, 
                        loggedIn: true
                    });
                    cookies.set('session_id', sessionID, {
                        path: '/',
                        httpOnly: true,
                        sameSite: 'lax',
                        maxAge: 86400,
                        secure: false // true если HTTPS
                    });

                    return json({success: true, message: 'Авторизация успешна!'});
                } else{
                  return json({success: false, message: 'Неверная эл. почта или неверный пароль!'});  
                }
            } else{
                return json({success: false, message: 'Неверная эл. почта или неверный пароль!'});
            }
        }
    }
    catch(error){
        if(error instanceof Error){
            return json({success: false, message: error.message});
        } else{
            console.error(error);
            return json({success: false, message: 'Неизвестная ошибка!'});
        }
        
    }
}
