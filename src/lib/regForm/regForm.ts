'use strict';
export async function regFormHandler(event: Event, regForm: HTMLFormElement){
    event.preventDefault();
    let form = new FormData(regForm);
    form.append('type', 'registration');
    try{
        let request = await fetch('/api/register', {
            method: 'POST',
            body: form,
            credentials: 'include'
        });
        if(!request.ok){
            throw new Error(`Ошибка HTTP: ${request.status}, ${request.statusText}`);
        }
        let data = await request.json();
        if(data.success){
            regForm.reset();
            return data.message;
        } else{
            return data.message;
        }
    }catch(e){
        console.error(e);
    }

}