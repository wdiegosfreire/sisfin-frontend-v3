<template>
	<v-app-bar>
		<v-toolbar-title>Statements</v-toolbar-title>
		<template v-slot:append>
			<v-btn @click.stop="accessModule()" title="Click to reload page" icon="mdi-rotate-3d-variant" />
			<v-btn @click.stop="toggleFilterField()" title="Click to search" icon="mdi-magnify" />
			<v-btn @click.stop="accessRegistration()" title="Click to register a new item" icon="mdi-plus" />
		</template>
	</v-app-bar>

	<df-period :month="month" :year="year" @periodChange="periodChange"></df-period>
	<template v-if="showSearchField">
		<v-row dense class="mb-1">
			<v-col cols="12" md="6">
				<v-autocomplete v-model="filter.statementType"
					label="Statement Type"
					item-title="name"
					item-value="identity"
					:items="statementTypeListCombo"
					@update:modelValue="periodChange(month, year)"
					clearable return-object>

					<template #item="{ item, props }">
						<v-list-item v-bind="props"><template #title>{{ item.raw.bank.name }} :: {{ item.raw.name }}</template></v-list-item>
					</template>
					<template #selection="{ item }">
						<span>{{ item.raw.bank.name }} :: {{ item.raw.name }}</span>
					</template>
				</v-autocomplete>
			</v-col>
			<v-col cols="12" md="6">
				<v-autocomplete v-model="filter.status"
					label="Status"
					item-title="name"
					item-value="identity"
					:items="statusListCombo"
					@update:modelValue="periodChange(month, year)"
					clearable return-object>
				</v-autocomplete>
			</v-col>
		</v-row>
	</template>

	<statement-result :collection="appStore.globalResult"
		@accessEdition="accessEdition"
		@executeExclusion="executeExclusion"
	/>

	<statement-form v-if="appStore.globalDialog"
		:statement="appStore.globalEntity"
		:bank-list-combo="appStore.globalBankListCombo"
		:location-list-combo="appStore.globalLocationListCombo"
		:account-list-combo-source="appStore.globalAccountListComboSource"
		:account-list-combo-target="appStore.globalAccountListComboTarget"
		:payment-method-list-combo="appStore.globalPaymentMethodListCombo"
		:statement-type-list-combo="appStore.globalStatementTypeListCombo"
		:objective-movement-list-installment-plan="appStore.globalObjectiveMovementListInstallmentPlan"

		@executeRegistration="executeRegistration"
		@accessRegistration="accessRegistration"
		@executeEdition="executeEdition"
		@cleanForm="cleanForm"
		@closeForm="closeForm"
	/>
</template>

<script lang="js">
import statementService from "@/pages/statement/statement/statementService.js";
import StatementResult from "@/pages/statement/statement/StatementResult.vue";
import StatementForm from "@/pages/statement/statement/StatementForm.vue";

import DfPeriod from "@/components/df-period/Period.vue";

export default {
	name: "Statement",

	components: { StatementResult, StatementForm, DfPeriod },

	mixins: [statementService],

	data() {
		return {
			statusListCombo: [
				{identity: "false", name: "Opened"},
				{identity: "true", name: "Closed"}
			],
		};
	},

	methods: {
		toggleFilterField() {
			if (this.showSearchField)
				this.clearFilters();

			this.showSearchField = !this.showSearchField;
		},

		periodChange(month, year) {
			this.month = month;
			this.year = year;

			if (this.year && this.year.length !== 4) {
				return;
			}

			this.appStore.setGlobalMonth(this.month);
			this.appStore.setGlobalYear(this.year);
			this.accessModule();
		},

		clearFilters() {
			this.filter.status = null;
			this.filter.statementType = null;
			this.accessModule();
		}
	},

	created() {
		this.appStore.setGlobalEntity({
			year: null,
			month: null,
			openingBalance: null,
			closingBalance: null,
			isClosed: false,
			statementType: {},
			statementItemList: [
				{
					identity: null,
					accountSource: {},
					accountTarget: {},
					location: {}
				}
			],
			userIdentity: null,
			statementFile: null
		});

		this.month = this.appStore.globalMonth;
		this.year = this.appStore.globalYear;

		let newDate = new Date();
		if (!this.month)
			this.month = newDate.getMonth();
		if (!this.year)
			this.year = newDate.getFullYear();

		if (this.month == 0) {
			this.month = 12;
			this.year--;
		}

		this.year = this.year + "";
		this.month = this.month.toString().padStart(2, "0");

		this.appStore.setGlobalMonth(this.month);
		this.appStore.setGlobalYear(this.year);

		this.accessModule();
	},
};
</script>
