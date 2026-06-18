import { writable } from "svelte/store";

export const cartUpgradeTrigger = writable(0);

export function triggerCartUpgrade(){
    cartUpgradeTrigger.update(i => i + 1);
}