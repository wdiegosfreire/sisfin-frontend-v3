<template>
	<v-dialog v-model="appStore.globalDialog" width="1000">
		<v-card class="mb-3">
			<v-toolbar>
				<v-toolbar-title>
					<span v-if="this.product.identity">Edit Product</span>
					<span v-else>New Product</span>
				</v-toolbar-title>
			</v-toolbar>

			<v-card-text>
				<v-row dense>
					<v-col v-if="product.identity" cols="12">
						<v-text-field label="Identity" readonly v-model="product.identity" />
					</v-col>

					<v-col cols="12" md="6">
						<v-autocomplete v-model="product.productCategory" label="Product Category" item-title="name" item-value="identity" :items="productCategoryListCombo" return-object autofocus />
					</v-col>
					<v-col cols="12" md="6">
						<v-autocomplete v-model="product.brand" label="Brand" item-title="name" item-value="identity" :items="brandListCombo" return-object />
					</v-col>
					<v-col cols="6" md="3">
						<v-text-field label="Items per Barcode" type="number" min="1" v-model.number="product.itemPerBarcode" />
					</v-col>
					<v-col cols="6" md="3">
						<v-text-field label="Quantity per Item" type="number" min="1" v-model.number="product.quantityPerItem" />
					</v-col>
					<v-col cols="6" md="3">
						<v-autocomplete label="Measurement Unit" v-model="product.measurementUnit" :item-title="traceMeasurementUnit" item-value="identity" :items="measurementUnitListCombo" return-object />
					</v-col>
					<v-col cols="6" md="3">
						<v-text-field label="Barcode" v-model="product.barcode" />
					</v-col>

					<v-col cols="12">
						<v-switch label="Favorite" v-model="product.isFavorite" color="primary" true-icon="mdi-check" false-icon="mdi-close" inset />
					</v-col>
				</v-row>

				<v-divider class="my-4" />

				<div class="text-subtitle-1 mb-3">Product Information</div>

				<v-row dense>
					<v-col cols="12">
						<v-autocomplete
							label="Existing Information"
							placeholder="Select One"
							persistent-placeholder
							v-model="selectedProductInfo"
							:items="productInfoListCombo"
							:item-title="traceProductInfo"
							:item-value="productInfoKey"
							:disabled="!product.productCategory"
							no-data-text="No information found for this category."
							@update:model-value="applyProductInfo"
							return-object
							clearable
						/>
					</v-col>

					<v-col cols="3" md="1">
						<v-text-field label="Order" :model-value="nextProductInfoOrder()" tabindex="-1" readonly />
					</v-col>
					<v-col cols="9" md="3">
						<v-autocomplete label="Property" v-model="productInfo.productProperty" item-title="name" item-value="identity" :items="productPropertyListTable" return-object />
					</v-col>
					<v-col cols="12" md="4">
						<v-text-field label="Description" v-model="productInfo.description" @keyup.enter="addProductInfo" />
					</v-col>
					<v-col cols="6" md="2">
						<v-switch label="Show Info" v-model="productInfo.showInfo" color="primary" true-icon="mdi-check" false-icon="mdi-close" inset />
					</v-col>
					<v-col cols="6" md="2">
						<v-switch label="Show Label" v-model="productInfo.showLabel" color="primary" true-icon="mdi-check" false-icon="mdi-close" inset />
					</v-col>
				</v-row>
				<v-row dense justify="end" class="mb-3">
					<v-col cols="auto">
						<v-btn height="40" @click="addProductInfo" variant="tonal" color="primary" prepend-icon="mdi-plus">Add</v-btn>
					</v-col>
				</v-row>

				<v-data-table
					:headers="productInfoHeaders"
					:items="product.productInfoList"
					density="compact"
					no-data-text="No information added."
					hide-default-footer
					:items-per-page="-1"
				>
					<template v-slot:[`item.showInfo`]="{ item }">
						<v-icon v-if="item.showInfo" icon="mdi-check" color="primary" size="small" />
					</template>
					<template v-slot:[`item.showLabel`]="{ item }">
						<v-icon v-if="item.showLabel" icon="mdi-check" color="primary" size="small" />
					</template>
					<template v-slot:[`item.actions`]="{ item }">
						<div class="d-flex justify-end">
							<v-btn :disabled="isFirstProductInfo(item)" @click="moveProductInfoUp(item)" title="Move up" icon="mdi-arrow-up" variant="text" size="small" tabindex="-1" />
							<v-btn :disabled="isLastProductInfo(item)" @click="moveProductInfoDown(item)" title="Move down" icon="mdi-arrow-down" variant="text" size="small" tabindex="-1" />
							<v-btn @click="removeProductInfo(item)" title="Remove" icon="mdi-trash-can-outline" variant="text" size="small" tabindex="-1" />
						</div>
					</template>
				</v-data-table>
			</v-card-text>

			<v-card-actions>
				<v-btn v-if="this.product.identity" width="150" @click="executeEdition" variant="tonal" color="primary">Confirm</v-btn>
				<v-btn v-else width="150" @click="executeRegistration" variant="tonal" color="primary">Confirm</v-btn>

				<v-btn width="150" @click="cleanForm" variant="tonal">Clear</v-btn>
				<v-btn width="150" @click="$emit('closeForm', product)" variant="tonal">Close</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<script>
import { useAppStore } from '@/stores/app';

import message from "@/components/mixins/message.js";

import { findProductInfoList } from "@/utils/queryService.js";

export default {
	name: "ProductForm",

	mixins: [ message ],

	props: {
		formData: {
			type: Object,
			required: true
		},

		brandListCombo: {
			type: Array,
			required: true
		},

		productCategoryListCombo: {
			type: Array,
			required: true
		},

		measurementUnitListCombo: {
			type: Array,
			required: true
		},

		productPropertyListTable: {
			type: Array,
			required: true
		}
	},

	data() {
		return {
			product: this.formData,
			productInfo: this.newProductInfo(),
			productInfoListCombo: [],
			selectedProductInfo: null,
			productInfoHeaders: [
				{ title: "Order", key: "order", align: "end", width: 100, sortable: false },
				{ title: "Property", key: "productProperty", align: "start", sortable: false, value: item => item.productProperty?.name ?? "" },
				{ title: "Description", key: "description", align: "start", sortable: false },
				{ title: "Show Info", key: "showInfo", align: "center", width: 110, sortable: false },
				{ title: "Show Label", key: "showLabel", align: "center", width: 110, sortable: false },
				{ title: "", key: "actions", align: "end", sortable: false, width: 140 }
			]
		}
	},

	created() {
		if (this.product.isFavorite === undefined || this.product.isFavorite === null) {
			this.product.isFavorite = false;
		}

		if (!Array.isArray(this.product.productInfoList)) {
			this.product.productInfoList = [];
		}

		this.product.productInfoList.forEach(item => {
			item.showInfo = item.showInfo ?? false;
			item.showLabel = item.showLabel ?? false;
		});

		this.product.productInfoList.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

		this.loadProductInfoListCombo();
	},

	watch: {
		"product.productCategory.identity"() {
			this.loadProductInfoListCombo();
		}
	},

	methods: {
		executeRegistration() {
			if (this.isMissingRequiredFields()) {
				return;
			}

			this.$emit('executeRegistration', this.product);
		},

		executeEdition() {
			if (this.isMissingIdentity() || this.isMissingRequiredFields()) {
				return;
			}

			this.$emit('executeEdition', this.product);
		},

		isMissingIdentity() {
			if (!this.product.identity) {
				this.$_message_showRequired("Missing product identity.");
				return true;
			}

			return false;
		},

		isMissingRequiredFields() {
			if (!this.product.barcode || !this.product.barcode.trim()) {
				this.$_message_showRequired("Missing product barcode.");
				return true;
			}

			if (!this.product.brand || !this.product.brand.identity) {
				this.$_message_showRequired("Missing product's brand.");
				return true;
			}

			if (!this.product.productCategory || !this.product.productCategory.identity) {
				this.$_message_showRequired("Missing product's category.");
				return true;
			}

			if (!Number.isInteger(this.product.itemPerBarcode)) {
				this.$_message_showRequired("Missing product items per barcode.");
				return true;
			}

			if (!Number.isInteger(this.product.quantityPerItem)) {
				this.$_message_showRequired("Missing product quantity per item.");
				return true;
			}

			if (!this.product.measurementUnit || !this.product.measurementUnit.identity) {
				this.$_message_showRequired("Missing product's measurement unit.");
				return true;
			}

			return false;
		},

		cleanForm() {
			this.product.barcode = "";
			this.product.itemPerBarcode = null;
			this.product.quantityPerItem = null;
			this.product.isFavorite = false;
			this.product.brand = undefined;
			this.product.productCategory = undefined;
			this.product.measurementUnit = undefined;
			this.product.productInfoList = [];
			this.productInfo = this.newProductInfo();
		},

		newProductInfo() {
			return { description: "", productProperty: undefined, showInfo: false, showLabel: false };
		},

		nextProductInfoOrder() {
			return this.product.productInfoList.reduce((max, item) => Math.max(max, item.order ?? 0), 0) + 1;
		},

		reorderProductInfoList() {
			this.product.productInfoList.forEach((item, index) => {
				item.order = index + 1;
			});
		},

		addProductInfo() {
			if (!this.productInfo.productProperty || !this.productInfo.productProperty.identity) {
				this.$_message_showRequired("Missing information property.");
				return;
			}

			if (!this.productInfo.description || !this.productInfo.description.trim()) {
				this.$_message_showRequired("Missing information description.");
				return;
			}

			this.product.productInfoList.push({
				order: this.nextProductInfoOrder(),
				description: this.productInfo.description.trim(),
				productProperty: this.productInfo.productProperty,
				showInfo: !!this.productInfo.showInfo,
				showLabel: !!this.productInfo.showLabel
			});

			this.productInfo = this.newProductInfo();
			this.selectedProductInfo = null;
		},

		removeProductInfo(item) {
			const index = this.product.productInfoList.indexOf(item);

			if (index >= 0) {
				this.product.productInfoList.splice(index, 1);
				this.reorderProductInfoList();
			}
		},

		isFirstProductInfo(item) {
			return this.product.productInfoList.indexOf(item) === 0;
		},

		isLastProductInfo(item) {
			return this.product.productInfoList.indexOf(item) === this.product.productInfoList.length - 1;
		},

		moveProductInfoUp(item) {
			this.swapProductInfo(this.product.productInfoList.indexOf(item), -1);
		},

		moveProductInfoDown(item) {
			this.swapProductInfo(this.product.productInfoList.indexOf(item), 1);
		},

		swapProductInfo(index, offset) {
			const list = this.product.productInfoList;
			const target = index + offset;

			if (index < 0 || target < 0 || target >= list.length)
				return;

			[list[index], list[target]] = [list[target], list[index]];
			this.reorderProductInfoList();
		},

		async loadProductInfoListCombo() {
			this.productInfoListCombo = [];
			this.selectedProductInfo = null;

			const productCategoryIdentity = this.product.productCategory?.identity;

			if (!productCategoryIdentity)
				return;

			try {
				this.productInfoListCombo = await findProductInfoList(productCategoryIdentity);
			}
			catch (error) {
				this.$_message_handleError(error);
			}
		},

		applyProductInfo(item) {
			if (!item)
				return;

			const propertyIdentity = item.productPropertyIdentity;
			this.productInfo.productProperty = this.productPropertyListTable.find(property => property.identity === propertyIdentity) ?? { identity: propertyIdentity, name: item.productPropertyName };
			this.productInfo.description = item.description ?? "";
		},

		traceProductInfo(item) {
			if (!item)
				return "";

			return [item.productPropertyName, item.description].filter(Boolean).join(" :: ");
		},

		productInfoKey(item) {
			if (!item)
				return null;

			return `${item.productPropertyIdentity}|${item.description}`;
		},

		traceMeasurementUnit(item) {
			if (!item || !item.name)
				return "";

			return item.acronym ? `${item.name} (${item.acronym})` : item.name;
		}
	},

	computed: {
		appStore() {
			return useAppStore()
		},
	}
};
</script>
