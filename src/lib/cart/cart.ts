export async function getCart(){
    try{
        let request = await fetch('/api/getCart');
        if(!request.ok){
            throw new Error('Ошибка соединения с корзиной!');
        } else{
            let cart = await request.json();
            if(cart.success){
                return cart.data;
            }
        }
    } catch(e){
        console.error(e);
    }
}
export async function changeQuantity(product_id: number, quantity: number){
    try{
        let request = await fetch('/api/changeQuantity', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    id: product_id,
                    quantity: quantity
                }),
                credentials: 'include'
        });
        if(!request.ok){
            throw new Error('Ошибка работы корзины!');
        }
    } catch(e){
        console.error(e);
    }
    
}
export async function cartSubmit(){
    try{
        let request = await fetch('/api/cartSubmit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                request: true
            }),
            credentials: 'include'
        });
        if(!request.ok){
            throw new Error(`Ошибка работы корзины!`);
        }
        let data = await request.json();
        return data;

    } catch(e: Error | any){
        console.error(e.message);
    }
}