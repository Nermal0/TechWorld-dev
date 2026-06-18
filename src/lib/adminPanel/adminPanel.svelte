<script lang="ts">
    import { form } from "$app/server";
    import { getProducts } from "$lib/scene/products";
    import { changeVisibility } from "./adminPanel";
    import { adminQuantity } from "./adminPanel";
    import { createProduct } from "./adminPanel";
    let {isAdminPanelVisible = $bindable()}: {isAdminPanelVisible: boolean} = $props();
    let products: Array<object> = $state([]);
    let status;
    async function getAdminProducts(){
        status = await getProducts() as object;
        if(status.success){
            products = status.products;
            // console.log(products);
        }
    }
    async function toggleVisib(id: number){
        let response = await changeVisibility(id);
        if(response){
            getAdminProducts();
        }
    }
    async function changeQuantity(id, quantity){
        let status = await adminQuantity(id, quantity);
        if(status){
            getAdminProducts();
        }
    }
    let message: boolean = $state(false);
    async function handleAddProduct(e: Event){
        e.preventDefault();
        let f = e.target as HTMLFormElement;
        let status = await createProduct(e, f);
        
        if(status){
            message = true;
            console.log(status);
            f.reset();
        }
    }

    getAdminProducts();
</script>
{#if products.length > 0}
    <div id="adminPanel">
        <h1>Админ-панель</h1>
        <button class="close-btn" onclick={()=>{isAdminPanelVisible = false}}>X</button>
        
        <div class="panel-content">
            <form id="createProduct" class="admin-form" onsubmit={handleAddProduct} method="POST">
        <h3>Добавить новый товар</h3>
        
        <div class="form-grid">
            <div class="form-group">
                <label>Название</label>
                <input type="text" name="name" placeholder="Например: iPhone 15 Pro" required>
            </div>
            
            <div class="form-group">
                <label>Цена (₽)</label>
                <input type="number" name="price" placeholder="0" min="0" required>
            </div>
        </div>

        <div class="form-grid">
            <div class="form-group">
                <label>Количество</label>
                <input type="number" name="quantity" placeholder="0" min="0" required>
            </div>
            
            <div class="form-group" id="category">
                <label>Категория</label>
                <select name="category">
                    <option value="iphone">Смартфоны</option>
                    <option value="ipad">Планшеты</option>
                    <option value="macbook">Ноутбуки</option>
                    <option value="other">Другое</option>
                </select>
            </div>
        </div>

        <div class="form-group full-width">
            <label>Описание</label>
            <textarea name="description" rows="3" placeholder="Краткое описание характеристик..."></textarea>
        </div>

        <div class="form-group full-width">
            <label>3D Модель (.glb)</label>
            <input type="file" name="model_src" accept=".glb" class="file-input">
        </div>

        <div class="form-checkbox">
            <label class="checkbox-container">
                <input type="checkbox" name="is_available" checked value="1">
                <span class="checkmark"></span>
                Товар доступен для продажи
            </label>
        </div>

        <button type="submit" class="btn-add-product">Добавить товар</button>
        {#if message}
            <div class="success-alert">
                <span class="icon">✓</span>
                    Товар успешно создан!
            </div>
        {/if}
    </form>

    <div class="divider"><span>Список товаров</span></div>
            {#each products as item}
                <div class="admin-item">
                    <div class="item-info">
                        <span class="item-id">#{(item as any).id}</span>
                        <span class="item-name">{(item as any).name}</span>
                        <span class="item-price">{(item as any).price} ₽</span>
                    </div>
                    
                    <div class="item-actions">
                        <button onclick={()=>{changeQuantity(item.id, -1)}}>-</button>
                        <span>{item.quantity}</span>
                        <button onclick={()=>{changeQuantity(item.id, 1)}}>+</button>
                        <span class="status-badge" class:active={(item as any).is_available}>
                            {(item as any).is_available ? 'Активен' : 'Скрыт'}
                        </span>
                        
                        <button 
                            class="toggle-btn" 
                            onclick={()=>{toggleVisib(item.id)}}
                        >
                            {(item as any).is_available ? 'Скрыть' : 'Показать'}
                        </button>
                    </div>
                </div>
            {/each}
        </div>
    </div>
{/if}

<style>
    /* --- Основной контейнер панели --- */
    #adminPanel {
        background: linear-gradient(135deg, #1a1f3a 0%, #16213e 50%, #0f1629 100%);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 16px;
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 90%;
        max-width: 700px;
        max-height: 85vh;
        display: flex;
        flex-direction: column;
        padding: 25px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        z-index: 1000;
        animation: slideIn 0.4s ease-out;
    }

    @keyframes slideIn {
        from { opacity: 0; transform: translate(-50%, -45%); }
        to { opacity: 1; transform: translate(-50%, -50%); }
    }

    h1 {
        margin: 0 0 20px 0;
        font-size: 24px;
        background: linear-gradient(135deg, #00d4ff, #0099ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        font-weight: 700;
        text-align: center;
        width: 100%;
    }

    .close-btn {
        position: absolute;
        top: 20px;
        right: 20px;
        background: rgba(255, 77, 77, 0.1);
        border: 1px solid rgba(255, 77, 77, 0.3);
        color: #ff4d4d;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        font-weight: bold;
        transition: all 0.2s;
    }

    .close-btn:hover {
        background: #ff4d4d;
        color: white;
        box-shadow: 0 0 10px rgba(255, 77, 77, 0.4);
        transform: rotate(90deg);
    }

    /* --- Контент и скролл --- */
    .panel-content {
        overflow-y: auto;
        padding-right: 5px;
        flex: 1;
    }

    .panel-content::-webkit-scrollbar { width: 6px; }
    .panel-content::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.1); }
    .panel-content::-webkit-scrollbar-thumb { background: rgba(0, 212, 255, 0.3); border-radius: 3px; }

    /* --- Карточка товара --- */
    .admin-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.05);
        border-radius: 10px;
        padding: 15px;
        margin-bottom: 12px;
        transition: all 0.2s;
    }

    .admin-item:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(0, 212, 255, 0.2);
        transform: translateX(5px);
    }

    .item-info { display: flex; flex-direction: column; gap: 4px; }
    .item-id { font-size: 11px; color: #00d4ff; font-family: monospace; opacity: 0.7; }
    .item-name { font-size: 16px; font-weight: 600; color: #fff; }
    .item-price { font-size: 13px; color: #a0aec0; }

    /* --- Действия с товаром --- */
    .item-actions { display: flex; align-items: center; gap: 10px; }

    /* Кнопки +/- и Toggle */
    .item-actions button, .toggle-btn {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #fff;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.2s ease;
        font-weight: bold;
    }

    /* Специфика для +/- */
    .item-actions button:first-child, .item-actions button:nth-child(3) {
        width: 28px; height: 28px; font-size: 16px;
        display: flex; align-items: center; justify-content: center;
    }
    
    .item-actions button:hover, .toggle-btn:hover {
        background: rgba(0, 212, 255, 0.2);
        border-color: #00d4ff;
        color: #00d4ff;
        box-shadow: 0 0 8px rgba(0, 212, 255, 0.3);
    }
    .item-actions button:active { transform: scale(0.95); }

    .item-actions span:not(.status-badge) {
        font-size: 14px; font-weight: 600; color: #fff;
        min-width: 20px; text-align: center; font-family: monospace;
    }

    /* Кнопка переключения видимости */
    .toggle-btn {
        padding: 6px 12px; font-size: 12px; min-width: 70px; margin-left: 10px;
    }
    .toggle-btn:hover { background: #00d4ff; color: #0f1629; }

    /* Бейдж статуса */
    .status-badge {
        font-size: 11px; padding: 4px 8px; border-radius: 4px;
        font-weight: bold; text-transform: uppercase; min-width: 60px; text-align: center;
    }
    .status-badge.active {
        background: rgba(0, 255, 128, 0.15); color: #00ff80; border: 1px solid rgba(0, 255, 128, 0.3);
    }
    .status-badge:not(.active) {
        background: rgba(255, 68, 68, 0.15); color: #ff4444; border: 1px solid rgba(255, 68, 68, 0.3);
    }

    /* --- Форма добавления --- */
    .admin-form {
        background: rgba(0, 0, 0, 0.2); padding: 20px; border-radius: 12px;
        margin-bottom: 25px; border: 1px solid rgba(255, 255, 255, 0.05);
    }
    .admin-form h3 {
        color: #fff; margin: 0 0 15px 0; font-size: 16px; text-transform: uppercase;
        letter-spacing: 1px; border-bottom: 1px solid rgba(0, 212, 255, 0.3);
        padding-bottom: 8px; display: inline-block;
    }

    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px; }
    .form-group { display: flex; flex-direction: column; gap: 6px; }
    .form-group.full-width { grid-column: span 2; margin-bottom: 15px; }
    .form-group label { font-size: 12px; color: rgba(255, 255, 255, 0.6); font-weight: 500; }

    .admin-form input, .admin-form select, .admin-form textarea {
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 6px; padding: 10px 12px; color: #fff; font-size: 14px;
        transition: all 0.2s; width: 100%; box-sizing: border-box;
    }
    .admin-form input:focus, .admin-form select:focus, .admin-form textarea:focus {
        outline: none; border-color: #00d4ff; background: rgba(0, 212, 255, 0.05);
        box-shadow: 0 0 0 2px rgba(0, 212, 255, 0.1);
    }
    #category option { color: black; }

    .file-input::file-selector-button {
        background: rgba(0, 212, 255, 0.1); border: 1px solid rgba(0, 212, 255, 0.3);
        color: #00d4ff; padding: 4px 8px; border-radius: 4px; cursor: pointer;
        margin-right: 10px; transition: all 0.2s;
    }
    .file-input::file-selector-button:hover { background: #00d4ff; color: #0f1629; }

    /* Чекбокс */
    .form-checkbox { margin-bottom: 20px; }
    .checkbox-container { display: flex; align-items: center; cursor: pointer; font-size: 14px; color: #fff; user-select: none; }
    .checkbox-container input { position: absolute; opacity: 0; cursor: pointer; height: 0; width: 0; }
    .checkmark {
        height: 18px; width: 18px; background-color: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 4px;
        margin-right: 10px; position: relative; transition: all 0.2s;
    }
    .checkbox-container:hover input ~ .checkmark { background-color: rgba(255, 255, 255, 0.2); }
    .checkbox-container input:checked ~ .checkmark { background-color: #00d4ff; border-color: #00d4ff; }
    .checkmark:after {
        content: ""; position: absolute; display: none; left: 6px; top: 2px;
        width: 4px; height: 9px; border: solid #0f1629; border-width: 0 2px 2px 0; transform: rotate(45deg);
    }
    .checkbox-container input:checked ~ .checkmark:after { display: block; }

    .btn-add-product {
        width: 100%; padding: 12px; background: linear-gradient(135deg, #00d4ff, #0099ff);
        border: none; border-radius: 8px; color: #fff; font-weight: 600; font-size: 14px;
        cursor: pointer; transition: all 0.3s; text-transform: uppercase; letter-spacing: 0.5px;
    }
    .btn-add-product:hover { transform: translateY(-2px); box-shadow: 0 4px 15px rgba(0, 212, 255, 0.4); }

    /* Разделитель */
    .divider {
        display: flex; align-items: center; text-align: center; margin: 20px 0;
        color: rgba(255, 255, 255, 0.3); font-size: 12px; text-transform: uppercase;
    }
    .divider::before, .divider::after { content: ''; flex: 1; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
    .divider span { padding: 0 10px; }

    /* Уведомление об успехе */
    .success-alert {
        margin-top: 15px; padding: 12px 16px; background: rgba(0, 255, 128, 0.1);
        border: 1px solid rgba(0, 255, 128, 0.3); border-radius: 8px;
        color: #00ff80; font-size: 14px; font-weight: 600;
        display: flex; align-items: center; gap: 10px;
        animation: fadeIn 0.3s ease-out; box-shadow: 0 4px 12px rgba(0, 255, 128, 0.1);
    }
    .success-alert .icon { font-size: 18px; line-height: 1; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }

    /* Адаптив */
    @media (max-width: 600px) {
        .form-grid { grid-template-columns: 1fr; }
        .form-group.full-width { grid-column: span 1; }
    }
</style>