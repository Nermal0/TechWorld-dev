'use strict';
import { db } from "../../../db";
import { error, json, type RequestHandler } from "@sveltejs/kit";

export async function POST({request}){
    try{
        let formData = await request.formData();

        let fio = (formData.get('fio') as string).trim();
        let email = (formData.get('email') as string).trim().toLowerCase();
        let phone = (formData.get('tel') as string).trim();
        let password = (formData.get('password') as string).trim();
        let type = formData.get('type') as string;

        console.log('Тип операции: ', type);
        if(fio === '' || email === '' || phone === '' || password === ''){
            return json({success: false, message: 'Пустые поля!'});
        } else{
            let checkQuery = db.prepare(`SELECT id from users WHERE email = ?`);
            let ifUserExists = checkQuery.get(email);
            if(ifUserExists){
                return json({success: false, message: 'Пользователь с таким E-mail уже существует!'});
            } else{
                let hash = await Bun.password.hash(password);
                let query = db.prepare(`INSERT INTO users(fio, email, password, phone) VALUES (?, ?, ?, ?)`);
                let result = query.run(fio, email, hash, phone);
                if(result.changes > 0){
                    return json({success: true, message: 'Пользователь успешно зарегистрирован! Можете авторизоваться.'});
                } else{
                    return json({success: false, message: 'Возникла ошибка при регистрации!'});
                }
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
