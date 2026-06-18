<script lang="ts">
    import { onMount } from "svelte";
    import { regFormHandler } from "./regForm";
    let { isRegFormOpen = $bindable(), isAuthFormOpen = $bindable() }: { isRegFormOpen: boolean, isAuthFormOpen: boolean } = $props();
    let patternPassword: string = $state('^(?=.*\\d)(?=.*[a-zA-Z]).{8,}$');
    let patternTel: string = $state("^\\+7\\s\\(\\d{3}\\)\\s\\d{3}-\\d{2}-\\d{2}$");
	let message: string = $state('');
    function toggleRegForm(){
        isRegFormOpen = false;
    }
    let phone = $state('');

    function formatPhone(value: string): string {
        let x = value.replace(/\D/g, '').substring(0, 11);
        if (x.startsWith('8')) x = x.substring(1);
        if (x.startsWith('7')) x = x.substring(1);

        let formatted = '+7';
        if (x.length > 0) formatted += ' (' + x.substring(0, 3);
        if (x.length >= 4) formatted += ') ' + x.substring(3, 6);
        if (x.length >= 7) formatted += '-' + x.substring(6, 8);
        if (x.length >= 9) formatted += '-' + x.substring(8, 10);

        return formatted;
    }

    function onInput(e: Event) {
        const input = e.target as HTMLInputElement;
        // Обновляем состояние, форматируя значение
        phone = formatPhone(input.value);
    }
    async function handleSubmit(eve: SubmitEvent) {
        const form = eve.target as HTMLFormElement;
        let result = await regFormHandler(eve, form);
		if(result){
			message = result;
		}
    }
    
</script>

<div id="regForm">
    <button type="button" class="btn btn-danger" onclick={()=>{toggleRegForm()}}>X</button>
	<form action="" method="POST" onsubmit={handleSubmit}>
		<h1>Регистрация</h1>
		<input type="text" name="fio" pattern="^[А-ЯЁ][а-яё]+\s[А-ЯЁ][а-яё]+\s[А-ЯЁ][а-яё]+$" title='ФИО с большой буквы с длиной от 2 символов через пробел.' id="fio" class="form-control" placeholder="Ваше ФИО:" required>
		<input type="email" name="email" id="email" class="form-control" placeholder="Ваша эл. почта:" title="Валидная почта." required>
		<input type="tel" name="tel" id="tel" bind:value={phone} oninput={onInput} class="form-control" pattern={patternTel} title="Валидный номер." placeholder="Ваш номер телефона:" required>
        <input type="password" name="password" pattern="{patternPassword}"  title="Пароль должен содержать 8 символов, должен содержать хотя-бы одну цифру и хотя-бы одну латинскую букву." id="password" class="form-control" placeholder="Ваш пароль:" required>
		<button type="submit" class="btn btn-success">Зарегистрироваться</button>
	</form>
	<span>Уже есть аккаунт? <a href="#" class="" onclick={()=>{isRegFormOpen = false; isAuthFormOpen = !isAuthFormOpen;}}>Авторизоваться</a></span>
	{#if message}
			<span>{message}</span>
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



