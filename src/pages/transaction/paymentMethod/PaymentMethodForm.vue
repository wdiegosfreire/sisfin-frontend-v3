<template>
	<v-dialog v-model="appStore.globalDialog" width="800">
		<v-card class="mb-3">
			<v-toolbar>
				<v-toolbar-title>
					<span v-if="this.paymentMethod.identity">Edit Payment Method</span>
					<span v-else>New Payment Method</span>
				</v-toolbar-title>
			</v-toolbar>

			<v-card-text>
				<v-row dense>
					<v-col v-if="paymentMethod.identity" cols="12">
						<v-text-field label="Identity" readonly v-model="paymentMethod.identity" />
					</v-col>
					<v-col cols="12">
						<v-text-field label="Name" v-model="paymentMethod.name" autofocus />
					</v-col>
					<v-col cols="12">
						<v-text-field label="Acronym" v-model="paymentMethod.acronym" maxlength="3" />
					</v-col>
				</v-row>
			</v-card-text>

			<v-card-actions>
				<v-btn v-if="this.paymentMethod.identity" width="150" @click="$emit('executeEdition', paymentMethod)" variant="tonal" color="primary">Confirm</v-btn>
				<v-btn v-else width="150" @click="$emit('executeRegistration', paymentMethod)" variant="tonal" color="primary">Confirm</v-btn>

				<v-btn width="150" @click="$emit('cleanForm', paymentMethod)" variant="tonal">Limpar</v-btn>
				<v-btn width="150" @click="$emit('closeForm', paymentMethod)" variant="tonal">Close</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<script lang="js">
import { useAppStore } from '@/stores/app';

export default {
	name: "PaymentMethodForm",

	props: {
		formData: {
			type: Object,
			required: true
		}
	},

	data() {
		return {
			paymentMethod: this.formData
		}
	},

	computed: {
		appStore() {
			return useAppStore()
		},
	}
};
</script>
