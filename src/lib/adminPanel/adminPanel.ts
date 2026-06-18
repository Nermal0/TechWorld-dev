export async function changeVisibility(id: number){
    try{
        let request = await fetch('/api/adminPanel', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: id
            }),
            credentials: 'include'
        })
        if(!request.ok){
            throw new Error('Ошибка админ-панели!');
        } else{
            let status = await request.json();
            if(status.success){
                return true;
            }
        }
    }catch(e){
        console.error(e);
    }
}
export async function adminQuantity(product_id: number, quantity: number){
    try{
        let request = await fetch('/api/adminQuantity', {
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
            throw new Error('Ошибка работы админ-панели!');
        }
        let data = await request.json();
        if(data.success){
            return true;
        }
    } catch(e){
        console.error(e);
    }
    
}
export async function createProduct(e: Event, form: HTMLFormElement){
    e.preventDefault();

    let formData = new FormData(form);
    formData.append('type', 'createProduct');
    try{
        let request = await fetch('/api/createProduct', {
            method: 'POST',
            body: formData
        });
        if(!request.ok){
            throw new Error('Ошибка запроса!');
        }
        let data = await request.json();
        if(data.success){
            form.reset();
            return true;
        } else{
            throw new Error(data.message);
        }
    } catch(e){
        console.error(e);
    }
}