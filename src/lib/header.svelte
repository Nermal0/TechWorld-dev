<script lang="ts">
	import { page } from "$app/state";
	let user = $derived(page.data.user) as object;
	$effect(()=>{
		user;
	})
	console.log(user);
	
	// let userStatus = $state(user) as object;
	let { isRegFormOpen = $bindable(), isAuthFormOpen = $bindable(), isCartVisible = $bindable(), isAdminPanelVisible = $bindable() }: { isRegFormOpen: boolean, isAuthFormOpen: boolean, isCartVisible: boolean, isAdminPanelVisible: boolean } = $props();

    function toggleRegForm(){
        isRegFormOpen = !isRegFormOpen;
		isAuthFormOpen = false;
    }
	async function destroySession(){
		await fetch('/api/logout', {
			method: 'POST'
		});
		console.log(user);
		window.location.reload();
	}
</script>

<nav class="navbar navbar-expand-lg z-3">
  <div class="container-fluid">
    <a class="navbar-brand" href="/"><img src="/logo.svg" alt=""></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav gap-1">
		{#if user}
			<li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Здраствуйте, {user.email}!
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#" onclick={()=>{isCartVisible = !isCartVisible;}}>Корзина</a></li>
			{#if user.role === 'admin'}
				<li><a class="dropdown-item" href="#" onclick={()=>{isAdminPanelVisible = !isAdminPanelVisible}}>Админ-панель</a></li>
			{/if}
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item" href="#" onclick={destroySession}>Выйти из аккаунта</a></li>
          </ul>
        </li>
		{:else}
			<li class="nav-item">
          		<a class="nav-link" href="#" onclick={()=>{toggleRegForm();}}>Регистрация/Авторизация</a>
        	</li>
		{/if}
        <li class="nav-item d-flex align-items-center ms-3">
    		<a href="/" class="email-link nav-link">
        		<!-- Иконка конверта -->
        		<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16" class="me-2">
            		<path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-4.758 2.855L15 11.114v-5.73zm-.034 6.878L9.271 8.82 8 9.583 6.728 8.82l-5.694 3.44A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.739zM1 11.114l4.758-2.876L1 5.383v5.73z"/>
        		</svg>
        		nermal060@gmail.com
    		</a>
		</li>
      </ul>
    </div>
  </div>
</nav>

<style>
	.navbar {
		background: linear-gradient(135deg, #1a1f3a 0%, #16213e 50%, #0f1629 100%);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid rgba(255, 255, 255, 0.15);
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
		padding: 0.5rem 0;
        width: fit-content;
        border-radius: 10px;
        margin-left: auto;
        margin-right: auto;
        margin-top: 10px;
        z-index: 3;
	}

	.navbar-brand {
		background: linear-gradient(135deg, #00d4ff, #0099ff);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		font-weight: 700;
		font-size: 1.5rem;
		letter-spacing: 0.5px;
	}
	.navbar-brand img{
		width: 60px;
		height: 60px;
	}

	.nav-link {
		color: #ffffff !important;
		font-weight: 500;
		transition: all 0.3s ease;
		padding: 0.5rem 0.8rem !important;
		border-radius: 8px;
	}

	.nav-link:hover {
		color: #00d4ff !important;
		background: rgba(0, 212, 255, 0.08);
		text-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
	}

	.navbar-toggler {
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 8px;
		padding: 0.4rem 0.6rem;
		transition: all 0.3s ease;
	}

	.navbar-toggler:hover {
		border-color: #00d4ff;
		box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
	}

	.navbar-toggler-icon {
		filter: brightness(0) invert(1);
	}

	/* Dropdown меню */
	.dropdown-menu {
		background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
		border: 1px solid rgba(255, 255, 255, 0.15);
		backdrop-filter: blur(10px);
		border-radius: 12px;
		padding: 0.5rem;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
		margin-top: 0.5rem;
	}

	.dropdown-item {
		color: #fff;
		transition: all 0.2s ease;
		border-radius: 6px;
		padding: 0.5rem 0.8rem;
	}

	.dropdown-item:hover {
		background: rgba(0, 212, 255, 0.15);
		color: #00d4ff;
	}

	.dropdown-divider {
		border-color: rgba(255, 255, 255, 0.1);
		margin: 0.4rem 0;
	}

	/* Мобильное меню */
	@media (max-width: 991px) {
		.navbar-collapse {
			background: rgba(15, 22, 41, 0.95);
			backdrop-filter: blur(10px);
			border-radius: 12px;
			padding: 1rem;
			margin-top: 0.5rem;
			border: 1px solid rgba(255, 255, 255, 0.1);
			box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
		}
	}
	    /* Стили для почты в навбаре */
    .email-link {
        display: flex;
        align-items: center;
        color: rgba(255, 255, 255, 0.7) !important;
        font-size: 0.9rem;
        padding: 0.4rem 0.8rem !important;
        border: 1px solid rgba(0, 212, 255, 0.2);
        background: rgba(0, 212, 255, 0.05);
        transition: all 0.3s ease;
    }

    .email-link:hover {
        color: #00d4ff !important;
        background: rgba(0, 212, 255, 0.15);
        border-color: #00d4ff;
        box-shadow: 0 0 12px rgba(0, 212, 255, 0.2);
        text-decoration: none;
    }

    .email-link svg {
        transition: transform 0.3s ease;
    }

    .email-link:hover svg {
        transform: rotate(-10deg) scale(1.1);
    }

    /* Адаптив для мобильных: убираем рамку и делаем компактнее */
    @media (max-width: 991px) {
        .email-link {
            margin-top: 0.5rem;
            justify-content: center;
            border: none;
            background: transparent;
            padding: 0.6rem !important;
        }
        
        .email-link:hover {
            background: rgba(0, 212, 255, 0.08);
            box-shadow: none;
        }
    }
</style>