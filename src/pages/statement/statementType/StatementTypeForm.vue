<template>
	<v-dialog v-model="appStore.globalDialog" width="800">
		<v-card class="mb-3">
			<v-toolbar>
				<v-toolbar-title>
					<span v-if="this.statementType.identity">Edit Statement Type</span>
					<span v-else>New Statement Type</span>
				</v-toolbar-title>
			</v-toolbar>

			<v-card-text>
				<v-row dense>
					<v-col v-if="statementType.identity" cols="12">
						<v-text-field label="Identity" readonly v-model="statementType.identity" />
					</v-col>
					<v-col cols="12">
						<v-text-field label="Name" v-model="statementType.name" autofocus />
					</v-col>
					<v-col cols="12">
						<v-autocomplete label="Bank" v-model="statementType.bank" item-title="name" item-value="identity" :items="bankListCombo" return-object />
					</v-col>
					<v-col cols="12">
						<df-autocomplete-account label="Source Account" v-model="statementType.accountSource" :items="accountListComboSource" validate-as="source" />
					</v-col>
				</v-row>
			</v-card-text>

			<v-card-actions>
				<v-btn v-if="this.statementType.identity" width="150" @click="$emit('executeEdition', statementType)" variant="tonal" color="primary">Confirm</v-btn>
				<v-btn v-else width="150" @click="$emit('executeRegistration', statementType)" variant="tonal" color="primary">Confirm</v-btn>

				<v-btn width="150" @click="$emit('cleanForm', statementType)" variant="tonal">Clear</v-btn>
				<v-btn width="150" @click="$emit('closeForm', statementType)" variant="tonal">Close</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<script>
import { useAppStore } from '@/stores/app';

import DfAutocompleteAccount from "@/components/df-autocomplete/AutocompleteAccount.vue";

// Mixins
import message from "@/components/mixins/message.js";

export default {
	name: "StatementTypeForm",

	components: { DfAutocompleteAccount },

	mixins: [ message ],

	props: {
		formData: {
			type: Object,
			required: true
		},

		bankListCombo: {
			type: Array,
			required: true
		},

		accountListComboSource: {
			type: Array,
			required: true
		}
	},

	data() {
		return {
			statementType: this.formData
		}
	},

	computed: {
		appStore() {
			return useAppStore()
		},
	}
};
</script>
