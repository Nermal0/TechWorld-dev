import { json } from "@sveltejs/kit";

export async function getProducts(){
    try{
        let request = await fetch('/api/products');
        if(!request.ok){
            throw new Error(`Ошибка: ${request.status}, ${request.statusText}`);
        }
        let products = await request.json();
        if(!products.success){
            throw new Error('Ошибка получения данных о товарах!');
        } else{
            return {
                success: true,
                products: products.data
            };
        }
    }catch(error){
        console.error(error);
    }
    
}
export async function addProduct(product_id: number){
    try{
        let request = await fetch('/api/addProduct', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({id: product_id}),
            credentials: 'include'
        });
        if(!request.ok){
            throw new Error(`Ошибка: ${request.status}, ${request.statusText}`);
        }
        let response = await request.json();
        return response;

    } catch(error){
        console.error(error);
        return false;
    }
}