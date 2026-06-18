'use strict';
export async function authFormHandler(event: Event, authForm: HTMLFormElement){
    event.preventDefault();
    let form = new FormData(authForm);
    form.append('type', 'authorisation');
    try{
        let request = await fetch('/api/auth', {
            method: 'POST',
            body: form,
            credentials: 'include'
        });
        if(!request.ok){
            throw new Error(`Ошибка HTTP: ${request.status}, ${request.statusText}`);
        }
        let data = await request.json();
        if(data.success){
            authForm.reset();
            return data.message;
        } else{
            return data.message;
        }
    }catch(e){
        console.error(e);
    }

}