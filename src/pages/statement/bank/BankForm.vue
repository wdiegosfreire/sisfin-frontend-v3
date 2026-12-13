<template>
	<v-dialog v-model="appStore.globalDialog" width="800">
		<v-card class="mb-3">
			<v-toolbar>
				<v-toolbar-title>
					<span v-if="this.bank.identity">Edit Bank</span>
					<span v-else>New Bank</span>
				</v-toolbar-title>
			</v-toolbar>

			<v-card-text>
				<v-row dense>
					<v-col v-if="bank.identity" cols="12">
						<v-text-field label="Identity" readonly v-model="bank.identity" />
					</v-col>
					<v-col cols="12">
						<v-text-field label="Name" v-model="bank.name" autofocus />
					</v-col>
				</v-row>
			</v-card-text>

			<v-card-actions>
				<v-btn v-if="this.bank.identity" width="150" @click="$emit('executeEdition', bank)" variant="tonal" color="primary">Confirm</v-btn>
				<v-btn v-else width="150" @click="$emit('executeRegistration', bank)" variant="tonal" color="primary">Confirm</v-btn>

				<v-btn width="150" @click="$emit('cleanForm', bank)" variant="tonal">Clear</v-btn>
				<v-btn width="150" @click="$emit('closeForm', bank)" variant="tonal">Close</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<script>
import { useAppStore } from '@/stores/app';

export default {
	name: "BankForm",

	props: {
		formData: {
			type: Object,
			required: true
		}
	},

	data() {
		return {
			bank: this.formData
		}
	},

	computed: {
		appStore() {
			return useAppStore()
		},
	}
};
</script>
