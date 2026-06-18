<script lang="ts">
    import { onMount } from "svelte";
    import { getCart } from "./cart";
    import { changeQuantity } from "./cart";
    import { cartUpgradeTrigger } from "$lib/stores/cartTrigger";
    import { triggerCartUpgrade } from "$lib/stores/cartTrigger";
    import { get } from "svelte/store";
    import { cartSubmit } from "./cart";
    let {isCartVisible = $bindable()}: {isCartVisible: boolean} = $props();
    let data: Array<object> = $state([]);
        let total;
    async function Cart(){
        let status = await getCart();
        if(status){
            data = status;
            console.log(data);
            message = ``;
            statu = false;
        }
    }
    let result: Array<number> = $state([]);
    let su = $derived(data.reduce((sum, item) => sum + (item.quantity * item.price), 0));
    let message:string = $state(``);
    let statu;
    async function cartSubm(){
        let status = await cartSubmit();
        if(status.success){
            statu = true;
            await Cart();
            message = 'Заказ оформлен!';
        } else{
            message = status.message;
        }
    }
    $effect(()=>{
        let count = get(cartUpgradeTrigger);
        console.log($cartUpgradeTrigger);
        // ;
        if(isCartVisible){
            Cart();
            // ;
        }
    })
    onMount(()=>{
        Cart();
        // ;
    })
    // ;
    
</script>
<div id="cart" class={!isCartVisible ? 'hidden' : ''}>
    <!-- Шапка корзины -->
    <div class="cart-header">
        <h2>Корзина</h2>
        <button class="close-btn" onclick={()=>{isCartVisible = !isCartVisible;}}>✕</button>
    </div>


    <div class="cart-content">
        {#if data.length > 0}
        
            {#each data as cartItem, index}
                <div class='cart-item'>
                    <div class="item-info">
                        <p class="item-name">{cartItem.name}</p>
                        <p class="item-price">{cartItem.price} ₽ / шт.</p>
                    </div>
                    
                    <div class="quantity-controls">
                        <button onclick={()=>{changeQuantity(cartItem.product_id, -1); ; Cart(); triggerCartUpgrade()}}>-</button>
                        <span>{cartItem.quantity}</span>
                        <button onclick={()=>{changeQuantity(cartItem.product_id, 1); ; Cart(); triggerCartUpgrade()}}>+</button>
                    </div>
                </div>
                <p class="item-total">Итого: {result[index] = cartItem.quantity * cartItem.price} ₽</p>
            {/each}
            <p class="item-total-total">Итого: {su} ₽</p>
        
            <button class="checkout-btn" onclick={cartSubm}>
                Оформить заказ
            </button>
        {:else if statu === true}
            <div class="empty-state">
                <p>Заказ оформлен</p>
            </div>
        {:else if statu === false}
            <div class="empty-state">
                <p>{message}</p>
            </div>
        {:else}
            <div class="empty-state">
                <p>Корзина пуста</p>
                <small>Добавьте товары из каталога</small>
            </div>
        {/if}
    </div>
</div>

<style>
    /* Основной контейнер */
    #cart {
        position: fixed;
        top: 0;
        left: 0;
        width: 400px;
        height: 100vh;
        background: linear-gradient(180deg, rgba(15, 22, 41, 0.98) 0%, rgba(26, 31, 58, 0.99) 100%);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-right: 1px solid rgba(0, 212, 255, 0.2); 
        box-shadow: 10px 0 40px rgba(0, 0, 0, 0.6); 
        z-index: 1000;
        display: flex;
        flex-direction: column;
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        transform: translateX(0);
    }

    /* Класс для скрытия корзины с анимацией */
    #cart.hidden {
        transform: translateX(-100%);
    }

    /* Шапка с заголовком и крестиком */
    .cart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 25px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(0, 0, 0, 0.2);
    }

    .cart-header h2 {
        margin: 0;
        color: #fff;
        font-size: 24px;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        background: linear-gradient(90deg, #fff, #00d4ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }

    /* Кнопка закрытия (X) */
    .close-btn {
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: rgba(255, 255, 255, 0.7);
        width: 36px;
        height: 36px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
    }

    .close-btn:hover {
        border-color: #ff4444;
        color: #ff4444;
        background: rgba(255, 68, 68, 0.1);
        transform: rotate(90deg);
    }

    /* Область контента со скроллом */
    .cart-content {
        flex: 1;
        overflow-y: auto;
        padding: 20px;
        display: flex;
        flex-direction: column;
        gap: 5px;
    }

    /* Карточка товара */
    .cart-item {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-radius: 12px;
        padding: 15px;
        transition: all 0.2s ease;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .cart-item:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(0, 212, 255, 0.3);
        transform: translateX(5px);
    }

    .item-name {
        font-size: 16px;
        font-weight: 600;
        color: #fff;
        margin: 0;
        line-height: 1.3;
    }

    .item-price {
        font-size: 13px;
        color: #a0aec0;
        margin: 0;
    }

    /* Контролы количества */
    .quantity-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: rgba(0, 0, 0, 0.3);
        border-radius: 8px;
        padding: 4px;
        margin-top: 5px;
    }

    .quantity-controls button {
        background: rgba(0, 212, 255, 0.1);
        border: 1px solid rgba(0, 212, 255, 0.2);
        color: #00d4ff;
        width: 30px;
        height: 30px;
        border-radius: 6px;
        cursor: pointer;
        font-weight: bold;
        font-size: 16px;
        transition: all 0.2s;
        align-items: center;
        text-align: center;
    }

    .quantity-controls button:hover {
        background: #00d4ff;
        color: #0f1629;
        box-shadow: 0 0 10px rgba(0, 212, 255, 0.4);
    }

    .quantity-controls span {
        font-size: 16px;
        font-weight: bold;
        color: #fff;
        min-width: 30px;
        text-align: center;
    }

    .item-total {
        font-size: 14px;
        color: #00d4ff;
        font-weight: 600;
        margin: 0;
        text-align: right;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        padding-top: 10px;
    }

    /* Кнопка "Оформить заказ" */
    .checkout-btn {
        margin-top: 0px;
        width: 100%;
        padding: 16px;
        background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
        border: none;
        border-radius: 12px;
        color: #fff;
        font-size: 16px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);
    }

    .checkout-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(0, 212, 255, 0.5);
        filter: brightness(1.1);
    }

    .checkout-btn:active {
        transform: translateY(0);
    }

    /* Пустая корзина */
    .empty-state {
        text-align: center;
        color: rgba(255, 255, 255, 0.4);
        margin-top: 100px;
    }
    
    .empty-state p {
        font-size: 18px;
        margin-bottom: 10px;
    }

    /* Скроллбар */
    .cart-content::-webkit-scrollbar {
        width: 6px;
    }
    .cart-content::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
    }
    .cart-content::-webkit-scrollbar-thumb {
        background: rgba(0, 212, 255, 0.3);
        border-radius: 3px;
    }

    /* Адаптив */
    @media (max-width: 768px) {
        #cart {
            width: 100%;
        }
    }
    /* Финальная сумма корзины */.item-total-total {    font-size: 18px;    color: #00ff88;    font-weight: 700;    margin-top: 20px;    text-align: center;    border-top: 2px solid rgba(0, 212, 255, 0.4);    border-bottom: 2px solid rgba(0, 255, 136, 0.3);    border-radius: 8px;    background: linear-gradient(135deg, rgba(0, 255, 136, 0.08) 0%, rgba(0, 212, 255, 0.06) 100%);    text-shadow: 0 0 12px rgba(0, 255, 136, 0.4);    letter-spacing: 0.5px;    animation: pulse-glow 2s ease-in-out infinite;}
@keyframes pulse-glow {    0%, 100% {        text-shadow: 0 0 12px rgba(0, 255, 136, 0.4);        box-shadow: inset 0 0 15px rgba(0, 255, 136, 0.1);    }    50% {        text-shadow: 0 0 20px rgba(0, 255, 136, 0.6);        box-shadow: inset 0 0 25px rgba(0, 255, 136, 0.15);    }}
/* Адаптив для мобильных */@media (max-width: 768px) {    .item-total-total {        font-size: 16px;                margin-top: 15px;    }}
</style>