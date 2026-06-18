<script lang="ts">
    import { onMount } from "svelte";
    import { getProducts } from "./products";
    import { page } from "$app/state";
    import { addProduct } from "./products";
    import { getCart } from "$lib/cart/cart";
    import { cartUpgradeTrigger } from "$lib/stores/cartTrigger";
    import { triggerCartUpgrade } from "$lib/stores/cartTrigger";
    import { get } from "svelte/store";


    let {isCartVisible = $bindable()}:{isCartVisible: boolean} = $props();
	let user = $derived(page.data.user) as object;
    
    let camera = $state(false);
    let camera_position: string = $state('0 0 10');
    let camera_anim: string = $state('');
    
    let product: HTMLElement | null = $state(null);
    function cameraOnClick(e: Event){
        product = e.target as HTMLElement;
        if(product.classList.contains('iphone')){
            camera = true;
            // camera_position = '';
            camera_anim = `property: position; to: -5 0 8.5; loop: false; easing: easeInOutCubic`;
        } else if(product.classList.contains('ipad')){
            camera = true;
            camera_anim = `property: position; to: -3 0 8.5; loop: false; easing: easeInOutCubic`;
        } else if(product.classList.contains('macbook')){
            camera = true;
            camera_anim = `property: position; to: 0 0 8.5; loop: false; easing: easeInOutCubic`;
        } else if(product.classList.contains('other')){
            camera = true;
            camera_anim = `property: position; to: 4 0 8.5; loop: false; easing: easeInOutCubic`;
        }
        Cart();
        productDesc();
        

    }
    function camReset(){
        camera = false;
        camera_anim = `property: position; to: 0 0 10; loop: false; easing: easeInOutCubic`;
        message = ``;
        searchData = '';
        searchList = [];
    }
    let iphones: Array<object> = $state([]) as Array<object>;
    let iphone: number = $state(0);

    let ipads: Array<object> = $state([]) as Array<object>;
    let ipad: number = $state(0);

    let macbooks: Array<object> = $state([]) as Array<object>;
    let macbook: number = $state(0);

    let others: Array<object> = $state([]) as Array<object>;
    let other: number = $state(0);

    let data: Array<object> = $state([]);
    async function Cart(){
        let status = await getCart();
        if(status){
            data = status;
            // console.log(data);
        }
    }
    async function Products(){
        let status = await getProducts();
        if(status?.success){
            let products = status.products as Array<object>;
            products.forEach((product) => {
                if (product.category.includes('iphone')) {
                    iphones.push(product);
                } else if (product.category.includes('ipad')) {
                    ipads.push(product);
                } else if (product.category.includes('macbook')) {
                    macbooks.push(product);
                } else {
                    others.push(product);
                }
            });
            console.log(iphones, ipads, macbooks, others);
        }
        // console.log();
    }
    function prevProduct(){
        if(product.classList.contains('iphone')){
            iphone > 0 ? iphone-- : iphone = iphones.length - 1;
        } else if(product.classList.contains('ipad')){
            ipad > 0 ? ipad-- : ipad = ipads.length - 1;
        } else if(product.classList.contains('macbook')){
            macbook > 0 ? macbook-- : macbook = macbooks.length - 1;
        } else if(product.classList.contains('other')){
            other > 0 ? other-- : other = others.length - 1;
        }
        Cart();
        productDesc();
        message = ``;
        
    }
    function nextProduct(){
        if(product.classList.contains('iphone')){
            iphone < iphones.length - 1 ? iphone++ : iphone = 0;
        } else if(product.classList.contains('ipad')){
            ipad < ipads.length - 1 ? ipad++ : ipad = 0;
        } else if(product.classList.contains('macbook')){
            macbook < macbooks.length - 1 ? macbook++ : macbook = 0;
        } else if(product.classList.contains('other')){
            other < others.length - 1 ? other++ : other = 0;
        }
        Cart();
        productDesc();
        message = ``;
        
    }
    let productID: number = $state(0);
    let productName: string = $state('');
    let productDescr: string = $state('');
    let productPrice: number = $state(0);
    let productQuantity: number = $state(0);
    let cartProductID: object = $state({});
    function productDesc(){
        if(product.classList.contains('iphone')){
            productID = iphones[iphone].id;
            productName = iphones[iphone].name;
            productDescr = iphones[iphone].description;
            productPrice = iphones[iphone].price;
            productQuantity = iphones[iphone].quantity;
            
        }
        if(product.classList.contains('ipad')){
            productID = ipads[ipad].id;
            productName = ipads[ipad].name;
            productDescr = ipads[ipad].description;
            productPrice = ipads[ipad].price;
            productQuantity = ipads[ipad].quantity;
        }
        if(product.classList.contains('macbook')){
            productID = macbooks[macbook].id;
            productName = macbooks[macbook].name;
            productDescr = macbooks[macbook].description;
            productPrice = macbooks[macbook].price;
            productQuantity = macbooks[macbook].quantity;
        }
        if(product.classList.contains('other')){
            productID = others[other].id;
            productName = others[other].name;
            productDescr = others[other].description;
            productPrice = others[other].price;
            productQuantity = others[other].quantity;
        }
        cartProductID = data.find((element)=> element.product_id === productID);
        // console.log(data);
        
    }
    let searchData: string = $state('');
    let searchInput: HTMLElement | null;
    let searchList: Array<object> = $state([]);
    function searchBar(){
        if(!product) return;
        if(!searchData) return;
        if(product?.classList.contains('iphone')){
            searchList = iphones.filter(item => item.name.toLowerCase().includes(searchData.toLowerCase()));
        } else if(product?.classList.contains('ipad')){
            searchList = ipads.filter(item => item.name.toLowerCase().includes(searchData.toLowerCase()));
        } else if(product?.classList.contains('macbook')){
            searchList = macbooks.filter(item => item.name.toLowerCase().includes(searchData.toLowerCase()));
        } else if(product?.classList.contains('other')){
            searchList = others.filter(item => item.name.toLowerCase().includes(searchData.toLowerCase()));
        }
        // console.log(searchList);
    }
    function filterProduct(item: object){
       if(product?.classList.contains('iphone')){
            iphone = iphones.indexOf(item);
            productID = item.id;
            productDescr = item.description;
            productName = item.name;
            productPrice = item.price;
            productQuantity = item.quantity;
        } else if(product?.classList.contains('ipad')){
            ipad = ipads.indexOf(item);
            productID = item.id;
            productDescr = item.description;
            productName = item.name;
            productPrice = item.price;
            productQuantity = item.quantity;
        } else if(product?.classList.contains('macbook')){
            macbook = macbooks.indexOf(item);
            productID = item.id;
            productDescr = item.description;
            productName = item.name;
            productPrice = item.price;
            productQuantity = item.quantity;
        } else if(product?.classList.contains('other')){
            other = others.indexOf(item);
            productID = item.id;
            productDescr = item.description;
            productName = item.name;
            productPrice = item.price;
            productQuantity = item.quantity;  
        }
        searchData = '';
        searchList = [];
    }
    // searchInput.addEventListener('change', ()=>{

    // })
    
    let status: object = $state({});
    let message: string = $state(``);
    async function addProdu(){
        status = await addProduct(productID);
        if(status.success){
            message = `Товар добавлен в корзину.`;
        } else{
            message = status?.message;
        }
        triggerCartUpgrade();
        await Cart();
        productDesc();
        console.log(productID, cartProductID.product_id);
    }
    // $effect(()=>{
    //     let count = get(cartUpgradeTrigger);
    //     // console.log(count);

    //     if(product){
    //         Cart();
    //         productDesc();   
    //     }
       

    // })
    
    let loaded: boolean = $state(false);
    onMount(async()=>{
        // searchInput = document.getElementById('searchInput');
        // searchInput?.addEventListener('input', searchBar);
        await Products();
        loaded = true;
        await Cart();

        const aScene = document.querySelector('a-scene');
        aScene?.addEventListener('loaded', ()=>{
            const video = document.getElementById('video');
            video.play();
            
        })
    })
</script>
{#if camera}
    <div id="actionBar" class="mx-auto">
        <div id="search">
            {#if searchList.length > 0}
                <div id="searchResults">
                    {#each searchList as item}
                        <a href="#" class="nav-link search-item" onclick={()=>{filterProduct(item)}}>{item.name}</a>
                    {/each}
                </div>
            {/if}
            <div id="searchBar">
              <input id="searchInput" type="search" placeholder="Введите название товара:" oninput={searchBar} bind:value={searchData}>
            </div>
        </div>
        <div id="menuBtns">
            <button class="nav-link" onclick={camReset}>Вернуться назад</button>
            <button class="nav-link" onclick={prevProduct}>Предыдущий товар</button>
            <button class="nav-link" onclick={nextProduct}>Следующий товар</button>
        </div>
    </div>
    
{/if}
{#if camera}
    <div id="productDesc">
    <h1>Информация о товаре</h1>
    <p>{productName}</p>
    <p>{productDescr}</p>
    <p>Цена: {productPrice} рублей</p>
    <p>В наличии: {productQuantity} шт.</p>
    {#if !user}
        <button id="disabledBtn" disabled>Авторизуйтесь, чтобы добавить в корзину</button>
    {:else}
        <button onclick={()=>{addProdu();}}>Добавить в корзину</button>
    {/if}
    {#if message}
        <p>{message}</p>
    {/if}
    
    
</div>
{/if}

{#if loaded}
    <a-scene light="defaultLightsEnabled: true">
    <a-assets>
        <a-asset-item id="show_room" src='/models/scifi_tron_studio_baked_by_christy_hsu.glb'></a-asset-item>
        
        <img id="banner" src="/videos/banner.webp" alt="">
        <!-- <video id="video" src="/videos/video.mp4" autoplay loop muted playsinline></video> -->
    </a-assets>

    <a-sky material="color: #0f172a; side: front"></a-sky>

    <a-camera position={camera_position} wasd-controls-enabled='false' look-controls-enabled='false'
    animation={camera_anim}></a-camera>

    <a-entity cursor='rayOrigin: mouse' raycaster='objects: .clickable'></a-entity>


    <a-entity 
    gltf-model='#show_room'
    scale='1 1 1'
    position='0 -3 0'>
    </a-entity>

    <a-circle
        position='-5 -1 6'
        rotation='-90 0 0'
        radius='0.5'
        material='color: #00d4ff; emissive: #00d4ff; emissiveIntensity: 0.6; transparent: true; opacity: 0.7; metalness: 0.8; roughness: 0.2'
        animation='property: material.emissiveIntensity; to: 0.95; dir: alternate; dur: 1500; easing: easeInOutSine; loop: true'
        animation__scale='property: scale; to: 1.15 1.15 1.15; dir: alternate; dur: 1500; easing: easeInOutSine; loop: true'>
    </a-circle>

{#if iphones.length > 0}
    <a-entity
    onclick={cameraOnClick}
    class="clickable iphone"
    scale='2 2 2'
    gltf-model={'/models/' + iphones[iphone].model_src + '.glb'} 
    position='-5 -1 6'
    
    animation__rotation='property: rotation; to: 0 360 0; dur: 8000; easing: linear; loop: true;'>
    </a-entity>
{/if}
    
{#if ipads.length > 0}
    <a-entity
    onclick={cameraOnClick}
    class="clickable ipad"
    scale='2 2 2'
    gltf-model={'/models/' + ipads[ipad].model_src + '.glb'} 
    position='-3 -1 6'
    
    animation__rotation='property: rotation; to: 0 360 0; dur: 8000; easing: linear; loop: true;'>
    </a-entity>
{/if}
    <a-circle
        position='-3 -1 6'
        rotation='-90 0 0'
        radius='0.5'
        material='color: #00d4ff; emissive: #00d4ff; emissiveIntensity: 0.6; transparent: true; opacity: 0.7; metalness: 0.8; roughness: 0.2'
        animation='property: material.emissiveIntensity; to: 0.95; dir: alternate; dur: 1500; easing: easeInOutSine; loop: true'
        animation__scale='property: scale; to: 1.15 1.15 1.15; dir: alternate; dur: 1500; easing: easeInOutSine; loop: true'>
    </a-circle>
    

    <a-circle
        position='-0 -1 6'
        rotation='-90 0 0'
        radius='0.5'
        material='color: #00d4ff; emissive: #00d4ff; emissiveIntensity: 0.6; transparent: true; opacity: 0.7; metalness: 0.8; roughness: 0.2'
        animation='property: material.emissiveIntensity; to: 0.95; dir: alternate; dur: 1500; easing: easeInOutSine; loop: true'
        animation__scale='property: scale; to: 1.15 1.15 1.15; dir: alternate; dur: 1500; easing: easeInOutSine; loop: true'>
    </a-circle>
{#if macbooks.length > 0}
    <a-entity
    onclick={cameraOnClick}
    class="clickable macbook"
    scale='1.5 1.5 1.5'
    gltf-model={'/models/' + macbooks[macbook].model_src + '.glb'} 
    position='0 -1 6'
    
    animation__rotation='property: rotation; to: 0 360 0; dur: 8000; easing: linear; loop: true;'>
    </a-entity>
{/if}
    

    <a-circle
        position='4 -1 6'
        rotation='-90 0 0'
        radius='0.5'
        material='color: #00d4ff; emissive: #00d4ff; emissiveIntensity: 0.6; transparent: true; opacity: 0.7; metalness: 0.8; roughness: 0.2'
        animation='property: material.emissiveIntensity; to: 0.95; dir: alternate; dur: 1500; easing: easeInOutSine; loop: true'
        animation__scale='property: scale; to: 1.15 1.15 1.15; dir: alternate; dur: 1500; easing: easeInOutSine; loop: true'>
    </a-circle>

{#if others.length > 0}
    <a-entity
    onclick={cameraOnClick}
    class="clickable other"
    scale='1 1 1'
    gltf-model={'/models/' + others[other].model_src + '.glb'} 
    position='4 -1 6'
    
    animation__rotation='property: rotation; to: 0 360 0; dur: 8000; easing: linear; loop: true;'>
    </a-entity>
{/if}
    

    <a-entity
    geometry='primitive: plane; width: 18.1; height: 8.3;'
    position='0 3 -2.65'
    rotation='0 0 0'
    material='src: #banner'
    >
    </a-entity>
</a-scene>
{/if}

<style>
    a-scene {
        width: 100%;
        height: 100%;
        z-index: 0;
    }

    #actionBar {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        width: 35%;
        max-width: 1200px;
        z-index: 5;
    }

    #search {
        margin-bottom: 15px;
    }

    #searchBar {
        width: 100%;
        margin-bottom: 10px;
    }

    #searchBar input {
        width: 100%;
        padding: 12px 16px;
        background: linear-gradient(135deg, rgba(26, 31, 58, 0.95) 0%, rgba(22, 33, 62, 0.95) 100%);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 8px;
        color: #ffffff;
        font-size: 14px;
        transition: all 0.3s ease;
    }

    #searchBar input:focus {
        outline: none;
        border-color: rgba(0, 212, 255, 0.3);
        box-shadow: 0 0 12px rgba(0, 212, 255, 0.2);
    }

    #searchResults {
        margin-bottom: 10px;
        max-height: 200px;
        overflow-y: auto;
    }

    #menuBtns {
        width: 100%;
        background: linear-gradient(135deg, #1a1f3a 0%, #16213e 50%, #0f1629 100%);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        display: flex;
        gap: 10px;
        padding: 12px 16px;
        animation: slideUp 0.4s ease-out;
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    #menuBtns .nav-link {
        color: #ffffff;
        font-weight: 500;
        padding: 10px 16px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.03);
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 14px;
        white-space: nowrap;
        flex: 1;
        text-align: center;
    }

    #menuBtns .nav-link:hover {
        color: #00d4ff;
        background: rgba(0, 212, 255, 0.08);
        border-color: rgba(0, 212, 255, 0.3);
        text-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 212, 255, 0.2);
    }

    #menuBtns .nav-link:active {
        transform: translateY(0);
    }

    /* Мобильная адаптация */
    @media (max-width: 768px) {
        #actionBar {
            width: calc(100% - 20px);
            bottom: 10px;
        }

        #menuBtns {
            flex-direction: column;
            gap: 8px;
            padding: 12px;
        }

        #menuBtns .nav-link {
            width: 100%;
            padding: 12px 16px;
            flex: unset;
        }

        #searchBar input {
            padding: 10px 12px;
            font-size: 13px;
        }
    }

    #productDesc {
        position: fixed;
        top: 50%;
        right: 20px;
        transform: translateY(-50%);
        width: 300px;
        max-height: 80vh;
        overflow-y: auto;
        background: linear-gradient(135deg, rgba(26, 31, 58, 0.95) 0%, rgba(22, 33, 62, 0.95) 100%);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 16px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        padding: 24px;
        z-index: 10;
        animation: slideInRight 0.4s ease-out;
    }

    #productDesc::-webkit-scrollbar {
        width: 6px;
    }

    #productDesc::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 3px;
    }

    #productDesc::-webkit-scrollbar-thumb {
        background: rgba(0, 212, 255, 0.3);
        border-radius: 3px;
    }

    #productDesc h1 {
        color: #fff;
        font-size: 22px;
        margin: 0 0 15px 0;
        background: linear-gradient(135deg, #00d4ff, #0099ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        font-weight: 700;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        padding-bottom: 10px;
    }

    #productDesc p {
        color: rgba(255, 255, 255, 0.9);
        font-size: 14px;
        line-height: 1.6;
        margin-bottom: 12px;
        text-align: center;
    }

    #productDesc p:last-of-type {
        font-size: 18px;
        font-weight: 600;
        color: #00d4ff;
        margin-top: 15px;
    }

    #productDesc button {
        width: 100%;
        margin-top: 15px;
        padding: 12px;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        background: linear-gradient(135deg, #00d4ff, #0099ff);
        color: #fff;
    }

    #productDesc button:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(0, 212, 255, 0.4);
    }

    #productDesc button:disabled {
        background: #4a5568;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
    }

    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateY(-50%) translateX(20px);
        }
        to {
            opacity: 1;
            transform: translateY(-50%) translateX(0);
        }
    }

    @media (max-width: 768px) {
        #productDesc {
            top: auto;
            bottom: 20px;
            right: 50%;
            transform: translateX(50%);
            width: 90%;
            max-width: 400px;
            max-height: 40vh;
        }

        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(50%) translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateX(50%) translateY(0);
            }
        }
    }
    #searchResults {        margin-bottom: 10px;        max-height: 200px;        overflow-y: auto;        background: linear-gradient(135deg, rgba(26, 31, 58, 0.95) 0%, rgba(22, 33, 62, 0.95) 100%);        backdrop-filter: blur(12px);        border: 1px solid rgba(255, 255, 255, 0.15);        border-radius: 8px;        padding: 8px 0;        animation: slideDown 0.3s ease-out;        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);    }
    #searchResults::-webkit-scrollbar {        width: 5px;    }
    #searchResults::-webkit-scrollbar-track {        background: rgba(255, 255, 255, 0.05);        border-radius: 3px;    }
    #searchResults::-webkit-scrollbar-thumb {        background: rgba(0, 212, 255, 0.3);        border-radius: 3px;    }
    #searchResults::-webkit-scrollbar-thumb:hover {        background: rgba(0, 212, 255, 0.5);    }
    .search-link {        display: block;        padding: 12px 16px;        color: rgba(255, 255, 255, 0.8);        text-decoration: none;        font-size: 14px;        transition: all 0.2s ease;        border-left: 3px solid transparent;        cursor: pointer;    }
    .search-link:hover {        color: #00d4ff;        background: rgba(0, 212, 255, 0.1);        border-left-color: #00d4ff;        padding-left: 20px;    }
    .search-link:active {        background: rgba(0, 212, 255, 0.15);        transform: scale(0.98);    }
    @keyframes slideDown {        from {            opacity: 0;            transform: translateY(-10px);        }        to {            opacity: 1;            transform: translateY(0);        }    }
    @media (max-width: 768px) {        #searchResults {            max-height: 150px;            padding: 6px 0;        }
        .search-link {            padding: 10px 12px;            font-size: 13px;        }
        .search-link:hover {            padding-left: 16px;        }    }
    
    #searchResults {
        margin-bottom: 10px;
        max-height: 200px;
        overflow-y: auto;
        background: linear-gradient(135deg, rgba(26, 31, 58, 0.95) 0%, rgba(22, 33, 62, 0.95) 100%);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(0, 212, 255, 0.2);
        border-radius: 8px;
        padding: 5px 0;
        animation: slideDown 0.3s ease-out;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 20; /* Чтобы перекрывало другие элементы */
    }

    /* Скроллбар для результатов */
    #searchResults::-webkit-scrollbar {
        width: 5px;
    }
    #searchResults::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.05);
    }
    #searchResults::-webkit-scrollbar-thumb {
        background: rgba(0, 212, 255, 0.3);
        border-radius: 3px;
    }

    /* Стиль каждой ссылки (элемента списка) */
    .search-item {
        display: block;
        padding: 10px 16px;
        color: rgba(255, 255, 255, 0.8);
        text-decoration: none;
        font-size: 14px;
        transition: all 0.2s ease;
        border-left: 3px solid transparent;
        cursor: pointer;
        background: transparent;
    }

    /* Эффект при наведении */
    .search-item:hover {
        color: #00d4ff;
        background: rgba(0, 212, 255, 0.1);
        border-left-color: #00d4ff;
        padding-left: 20px; /* Небольшой сдвиг вправо */
        text-shadow: 0 0 5px rgba(0, 212, 255, 0.3);
    }

    /* Эффект при нажатии */
    .search-item:active {
        background: rgba(0, 212, 255, 0.15);
        transform: scale(0.99);
    }

    /* Анимация появления списка */
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    /* Адаптив для мобильных */
    @media (max-width: 768px) {
        #searchResults {
            max-height: 150px;
        }
        .search-item {
            padding: 8px 12px;
            font-size: 13px;
        }
        .search-item:hover {
            padding-left: 16px;
        }
    }
</style>

