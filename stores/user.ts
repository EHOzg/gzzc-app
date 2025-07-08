// stores/user.ts
import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
	state: () => ({
		token: '',
		userInfo: null as Record<string, any> | null,
		permissions: [] as string[]
	}),

	actions: {
		setToken(token: string) {
			this.token = token;
		},

		setUserInfo(userInfo: Record<string, any>) {
			this.userInfo = userInfo;
		},

		setPermissions(permissions: string[]) {
			this.permissions = permissions;
		},

		getUserInfo(id: string) {
			return new Promise((resolve) => {
				resolve(id);
			});
		},

		removeToken() {
			this.token = '';
			this.userInfo = null;
			this.permissions = [];
		}
	},

	persist: true
});
