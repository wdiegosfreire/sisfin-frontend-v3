<template>
	<v-dialog v-model="appStore.globalDialog" width="1000">
		<v-card class="mb-3">
			<v-toolbar>
				<v-toolbar-title>
					<span v-if="this.statementPattern.identity">Edit Statement Pattern</span>
					<span v-else>New Statement Pattern</span>
				</v-toolbar-title>
			</v-toolbar>

			<v-card-text>
				<v-row dense>
					<v-col v-if="statementPattern.identity" cols="12">
						<v-text-field label="Identity" readonly v-model="statementPattern.identity" />
					</v-col>

					<v-col cols="12" md="6">
						<v-text-field label="Comparator" v-model="statementPattern.comparator" :readonly="Boolean(statementPattern.identity)" />
					</v-col>
					<v-col cols="12" md="6">
						<v-text-field label="Description" v-model="statementPattern.description" autofocus />
					</v-col>

					<v-col cols="12">
						<df-autocomplete-account label="Source Account" v-model="statementPattern.accountSource" :items="accountListComboTarget" validate-as="source" />
					</v-col>
					<v-col cols="12">
						<df-autocomplete-account label="Target Account" v-model="statementPattern.accountTarget" :items="accountListComboTarget" validate-as="target" />
					</v-col>

					<v-col cols="12">
						<v-autocomplete label="Location" v-model="statementPattern.location" item-title="name" item-value="identity" :items="locationListCombo" return-object />
					</v-col>
					<v-col cols="12" md="6">
						<v-autocomplete label="Payment Method" v-model="statementPattern.paymentMethod" item-title="name" item-value="identity" :items="paymentMethodListCombo" return-object />
					</v-col>
					<v-col cols="12" md="6">
						<v-autocomplete v-model="statementPattern.statementType" label="Statement Type" :item-title="traceStatementType" item-value="identity" :items="statementTypeListCombo" return-object />
					</v-col>
				</v-row>
			</v-card-text>

			<v-card-actions>
				<v-btn v-if="this.statementPattern.identity" width="150" @click="executeEdition" variant="tonal" color="primary">Confirm</v-btn>
				<v-btn v-else width="150" @click="executeRegistration" variant="tonal" color="primary">Confirm</v-btn>

				<v-btn width="150" @click="cleanForm" variant="tonal">Clear</v-btn>
				<v-btn width="150" @click="$emit('closeForm', statementPattern)" variant="tonal">Close</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<script>
import { useAppStore } from '@/stores/app';

import DfAutocompleteAccount from "@/components/df-autocomplete/AutocompleteAccount.vue";

import message from "@/components/mixins/message.js";

export default {
	name: "StatementPatternForm",

	components: { DfAutocompleteAccount },

	mixins: [ message],

	props: {
		formData: {
			type: Object,
			required: true
		},

		locationListCombo: {
			type: Array,
			required: true
		},

		accountListComboTarget: {
			type: Array,
			required: true
		},

		paymentMethodListCombo: {
			type: Array,
			required: true
		},

		statementTypeListCombo: {
			type: Array,
			required: true
		}
	},

	data() {
		return {
			statementPattern: this.formData
		}
	},

	methods: {
		executeRegistration() {
			if (this.isMissingRequiredFields()) {
				return;
			}

			this.$emit('executeRegistration', this.statementPattern);
		},

		executeEdition() {
			if (this.isMissingIdentity() || this.isMissingRequiredFields()) {
				return;
			}

			this.$emit('executeEdition', this.statementPattern);
		},

		isMissingIdentity() {
			if (!this.statementPattern.identity) {
				this.$_message_showRequired("Missing statement pattern identity.");
				return true;
			}

			return false;
		},

		isMissingRequiredFields() {
			if (!this.statementPattern.comparator || !this.statementPattern.comparator.trim()) {
				this.$_message_showRequired("Mising statement pattern comparator.");
				return true;
			}

			if (!this.statementPattern.description || !this.statementPattern.description.trim()) {
				this.$_message_showRequired("Missing statement pattern description.");
				return true;
			}

			if (!this.statementPattern.accountSource || !this.statementPattern.accountSource.identity) {
				this.$_message_showRequired("Missing statement pattern's source account.");
				return true;
			}

			if (!this.statementPattern.accountTarget || !this.statementPattern.accountTarget.identity) {
				this.$_message_showRequired("Missing statement pattern's target account.");
				return true;
			}

			if (!this.statementPattern.paymentMethod || !this.statementPattern.paymentMethod.identity) {
				this.$_message_showRequired("Missing statement pattern's payment method.");
				return true;
			}

			return false;
		},

		cleanForm() {
			if (!this.statementPattern.identity) {
				this.statementPattern.comparator = "";
			}

			this.statementPattern.description = "";
			this.statementPattern.location = undefined;
			this.statementPattern.accountSource = undefined;
			this.statementPattern.accountTarget = undefined;
			this.statementPattern.paymentMethod = undefined;
			this.statementPattern.statementType = undefined;
		},

		traceStatementType(item) {
			if (!item || !item.bank || !item.name)
				return "";

			return `${item.bank.name} :: ${item.name}`;
		}
	},

	computed: {
		appStore() {
			return useAppStore()
		},
	}
};
</script>
