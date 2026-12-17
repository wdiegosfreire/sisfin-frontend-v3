import { useAppStore } from '@/stores/app';

import transactionApiInstance from "@/components/axios/transaction/transactionApiInstance.js";

// Read-only queries used to load auxiliary data outside the main flows (accessModule, accessRegistration, etc.)

function config(params) {
	return {
		params,
		headers: {
			Authorization: "Bearer " + useAppStore().sessionToken
		}
	};
}

export async function findProductInfoList(productCategoryIdentity) {
	const response = await transactionApiInstance.get("/api/v1/product-infos", config({ productCategoryIdentity }));

	return response.data ?? [];
}
