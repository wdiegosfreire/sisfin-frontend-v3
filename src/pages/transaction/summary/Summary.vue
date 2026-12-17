<template>
	<v-app-bar>
		<v-toolbar-title>Summary</v-toolbar-title>
		<template v-slot:append>
			<v-btn @click.stop="accessModule()" title="Click to reload page" icon="mdi-rotate-3d-variant" />
		</template>
	</v-app-bar>

	<df-period :month="month" :year="year" @periodChange="periodChange" :allowPartialSearch="false"></df-period>
	<v-row dense class="mb-2">
		<v-col cols="12">
			<v-autocomplete @update:modelValue="periodRangeUpdate" v-model="periodRange" label="Period Range" :items="periodRangeList" />
		</v-col>
	</v-row>

	<v-card class="mb-3">
		<v-card-title>Incoming & Outcoming</v-card-title>
		<v-card-text class="text-left">
			<v-row dense class="mb-2">
				<v-col cols="12">
					<v-autocomplete @update:modelValue="balanceAccountSelectedUpdate" v-model="balanceAccountSelected" label="Balance Account" item-value="identity" :item-title="traceAccount" :items="accountListBalanceCombo" return-object />
				</v-col>
				<v-col v-for="(label, index) in incomingOutcomingSummaryTableData.labels" :key="index" cols="12" sm="6" md="4" lg="2">
					<v-card elevation="8" class="h-100">
						<v-card-title class="text-h5">{{ label }}</v-card-title>
						<v-table>
							<tbody>
								<tr v-for="data in incomingOutcomingSummaryTableData.datasets" :key="data.label">
									<td class="pr-0" style="width: 1px;">{{ data.identifier }}.</td>
									<td>{{ data.label }}</td>
									<td class="text-right">{{ currency(data.data[index]) }}</td>
									<td class="pl-0" style="width: 1px;"><v-icon :icon="data.icon" /></td>
								</tr>
							</tbody>
						</v-table>
					</v-card>
				</v-col>
			</v-row>
		</v-card-text>
	</v-card>

	<v-card>
		<v-card-title>Outcomming by Account</v-card-title>
		<v-card-text class="text-left">
			<v-row dense class="mb-5">
				<v-col cols="12">
					<v-autocomplete @update:modelValue="outcomingAccountSelectedUpdate" v-model="outcomingAccountSelected" label="Outcoming Account" item-value="level" :item-title="traceAccount" :items="accountListOutcomingCombo" return-object />
				</v-col>
				<v-col v-for="(mapData, mapKey) in outcomingSummaryPieChart" :key="mapKey" cols="12" sm="6" md="4" lg="2">
					<v-card elevation="8" class="h-100">
						<v-card-title class="text-h5">{{ mapKey }}</v-card-title>
						<pie-chart :chartData="mapData" />
					</v-card>
				</v-col>
				<v-col cols="12">
					<line-chart :chartData="outcomingSummaryLineChart" />
				</v-col>
			</v-row>
		</v-card-text>
	</v-card>
</template>

<script>
import { useAppStore } from '@/stores/app';

import summaryService from "./summaryService.js";

import DfPeriod from "@/components/df-period/Period.vue";

import message from "@/components/mixins/message.js";

import PieChart from '@/components/df-chart/Pie.vue';
import LineChart from '@/components/df-chart/Line.vue';

import { currency, traceAccount } from '@/utils/filters.js';

export default {
	name: "Summary",

	components: {
		DfPeriod, PieChart, LineChart
	},

	mixins: [ summaryService, message ],

	data() {
		return {
			month: "",
			year: ""
		};
	},

	methods: {
		currency,
		traceAccount,

		periodChange(month, year) {
			this.month = month;
			this.year = year;

			if (this.month && this.year && this.year.length == 4) {
				this.appStore.setGlobalMonth(this.month);
				this.appStore.setGlobalYear(this.year);

				this.accessModule();
			}
		},

		periodRangeUpdate(newValue) {
			this.periodRange = newValue;
			this.accessModule();
		},

		balanceAccountSelectedUpdate(newValue) {
			this.balanceAccountSelected = newValue;
			this.accessModule();
		},

		outcomingAccountSelectedUpdate(newValue) {
			this.outcomingAccountSelected = newValue;
			this.accessModule();
		},

		chartInstance(chart) {
			this.chart = chart;
		}
	},

	computed: {
		appStore() {
			return useAppStore()
		},
	},

	created() {
		this.appStore.setGlobalEntity({
			identity: null,
			description: null,
			location: {},
			objectiveMovementList: [],
			objectiveItemList: []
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
	}
}
</script>
