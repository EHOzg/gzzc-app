import App from './App.vue';

// #ifdef VUE3
import { createSSRApp } from 'vue';
import { createPinia, Pinia } from 'pinia';
import { createPersistedState } from 'pinia-plugin-persistedstate';
import type { App as VueApp } from 'vue';

export function createApp(): {
	app: VueApp<Element>;
	pinia: Pinia;
} {
	const app = createSSRApp(App);

	const pinia = createPinia();

	pinia.use(
		createPersistedState({
			storage: {
				getItem(key: string): string | null {
					return uni.getStorageSync(key);
				},
				setItem(key: string, value: string): void {
					uni.setStorageSync(key, value);
				}
			}
		})
	);

	app.use(pinia);

	return {
		app,
		pinia
	};
}
// #endif
