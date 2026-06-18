<script lang="ts">
    import { page } from "$app/state";
	let user = $derived(page.data.user) as object;
    import { authFormHandler } from "./authForm";
    let { isRegFormOpen = $bindable(), isAuthFormOpen = $bindable(), userStatus = $bindable() }: { isRegFormOpen: boolean, isAuthFormOpen: boolean, userStatus: boolean } = $props();
    let message: string = $state('');
    function toggleAuthForm(){
        isAuthFormOpen = false;
    }

    async function handleSubmit(eve: SubmitEvent) {
        const form = eve.target as HTMLFormElement;
        let result = await authFormHandler(eve, form);
		if(result === 'Авторизация успешна!'){
			message = result;
            userStatus = true;
            // console.log(user);
            window.location.reload();
		} else{
            message = result;
        }
    }
</script>
<div id="authForm">
    <button type="button" class="btn btn-danger" onclick={toggleAuthForm}>X</button>
    
    <form onsubmit={handleSubmit} method="POST">
        <h1>Авторизация</h1>
        
        <input 
            type="email" 
            name="email" 
            id="email" 
            class="form-control" 
            placeholder="Ваша эл. почта:" 
            title="Валидная почта." 
            required
        >
        
        <input 
            type="password" 
            name="password" 
            id="password" 
            class="form-control" 
            placeholder="Ваш пароль:" 
            title="Напишите пароль." 
            required
        >
        
        <button type="submit" class="btn btn-success">Войти</button>
    </form>
    
    <span>Нет аккаунта? 
        <a href="#" onclick={() => { isAuthFormOpen = false; isRegFormOpen = true; }}>Зарегистрироваться</a>
    </span>
    
    {#if message}
        <span class="status-message">{message}</span>
    {/if}
</div>

<style>
    div {
        background: linear-gradient(135deg, #1a1f3a 0%, #16213e 50%, #0f1629 100%);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 16px;
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        flex-direction: column;
        width: 90%;
        max-width: 420px;
        padding: 20px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        text-align: center;
        z-index: 3;
        animation: slideIn 0.5s ease-out;
    }

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translate(-50%, -60%);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%);
        }
    }

    form {
        display: flex;
        flex-direction: column;
        width: 100%;
        gap: 12px;
        padding: 15px 0;
        text-align: center;
    }

    h1 {
        color: #fff;
        font-size: 28px;
        margin: 0 0 10px 0;
        background: linear-gradient(135deg, #00d4ff, #0099ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }

    .form-control {
        padding: 12px 16px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        color: #ffffff !important;
        font-size: 14px;
        transition: all 0.3s ease;
        outline: none;
    }

    .form-control::placeholder {
        color: rgba(255, 255, 255, 0.7) !important;
    }

    .form-control:focus {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(0, 212, 255, 0.5);
        box-shadow: 0 0 12px rgba(0, 212, 255, 0.2);
    }

    form .btn {
        padding: 12px 20px;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        margin-top: 8px;
    }

    form .btn-success {
        background: linear-gradient(135deg, #00d4ff, #0099ff);
        color: #fff;
    }

    form .btn-success:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 212, 255, 0.3);
    }

    form .btn-success:active {
        transform: translateY(0);
    }

    .btn-danger {
        width: 30px; /* Немного поправил ширину для крестика, чтобы была круглой */
        height: 30px;
        margin-left: auto;
        /* border-radius: 50%; */
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        background: #ff4d4d;
        color: white;
        font-weight: bold;
    }

    span {
        color: #ffffff !important;
        font-size: 14px;
        margin-top: 15px;
    }
    
    .status-message {
        display: block;
        margin-top: 10px;
        color: #00d4ff !important; /* Цвет сообщения */
    }

    a {
        color: #00d4ff;
        text-decoration: none;
        font-weight: 600;
        transition: color 0.3s ease;
    }

    a:hover {
        color: #00ffff;
        text-decoration: underline;
    }

    @media (max-width: 480px) {
        div {
            width: 95%;
            padding: 15px;
        }

        h1 {
            font-size: 24px;
        }
    }
</style>