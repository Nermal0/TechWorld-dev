<script lang='ts'>
    import { onMount } from "svelte";
    import Header from "$lib/header.svelte";
    import RegForm from "../lib/regForm/regForm.svelte";
    import AuthForm from "../lib/authForm/authForm.svelte";
    import Scene from "$lib/scene/scene.svelte";
    import Cart from "$lib/cart/cart.svelte";
    import AdminPanel from "$lib/adminPanel/adminPanel.svelte";


    let isRegFormVisible: boolean = $state(false);
    let isAuthFormVisible: boolean = $state(false);
    let userStatus: boolean = $state(false); 
    let isCartVisible: boolean = $state(false);
    let isAdminPanelVisible: boolean = $state(false);
    
</script>
<Header bind:isRegFormOpen = {isRegFormVisible}
    bind:isAuthFormOpen = {isAuthFormVisible}
    bind:isCartVisible = {isCartVisible}
    bind:isAdminPanelVisible = {isAdminPanelVisible}>
</Header>
{#if isRegFormVisible}
    <RegForm bind:isRegFormOpen = {isRegFormVisible}
        bind:isAuthFormOpen={isAuthFormVisible}>
    </RegForm>
{/if}
{#if isAuthFormVisible}
    <AuthForm
        bind:isRegFormOpen = {isRegFormVisible}
        bind:isAuthFormOpen = {isAuthFormVisible}
        bind:userStatus = {userStatus}>
    </AuthForm>
{/if}
{#if isCartVisible}
    <Cart
        bind:isCartVisible = {isCartVisible}>
    </Cart>
{/if}
{#if isAdminPanelVisible}
    <AdminPanel
    bind:isAdminPanelVisible = {isAdminPanelVisible}>
    </AdminPanel>
{/if}
<Scene bind:isCartVisible = {isCartVisible}>
</Scene>
<style>
    :global(body){
        margin: 0;
        padding: 0;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    }
</style>
