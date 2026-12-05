<template>
	<!--
		The order of the columns changes with the window width, without duplicating the buttons:
		- md and wider: [decrease square] [month grows] [year grows] [increase square]
		- narrower:     [month 6] [year 6]
		                [decrease square, left] [increase square, right]

		mb-1 replaces the dense row's negative bottom margin (-4px) with +4px, so the space below the
		component (4px column padding + 4px margin = 8px) matches the gutter between dense grid rows.
	-->
	<v-row dense class="mb-1">
		<v-col v-if="allowDecreaseIncrease" cols="6" md="auto" order="3" order-md="1" class="d-flex justify-start">
			<v-btn @click.stop="decreasePeriod()" title="Previous period" color="primary" variant="tonal" width="56" min-width="56" height="56">
				<v-icon size="28">mdi-chevron-left-circle</v-icon>
			</v-btn>
		</v-col>

		<v-col cols="6" md order="1" order-md="2">
			<v-autocomplete v-model="selectedMonth"
				autofocus
				hide-details
				label="Month"
				item-title="monthName"
				item-value="monthNumber"
				:items="monthList"
				:style="ignoreMonth ? 'opacity: 0.5' : 'opacity: 1'"
				:readonly="ignoreMonth"
				@update:modelValue="periodChange()">

				<template #append-inner v-if="allowPartialSearch">
					<v-icon @click.stop="ignoreMonthChange()" color="primary" class="switch">{{ getMonthAppendInnerIcon() }}</v-icon>
				</template>
			</v-autocomplete>
		</v-col>

		<v-col cols="6" md order="2" order-md="3">
			<v-text-field v-model="selectedYear"
				type="text"
				hide-details
				label="Year"
				maxlength="4"
				:style="ignoreYear ? 'opacity: 0.5' : 'opacity: 1'"
				:readonly="ignoreYear"
				@input="periodChange();"
				@click:append-inner="ignoreYearChange()">

				<template #append-inner v-if="allowPartialSearch">
					<v-icon @click.stop="ignoreYearChange()" color="primary" class="switch">{{ getYearAppendInnerIcon() }}</v-icon>
				</template>
			</v-text-field>
		</v-col>

		<v-col v-if="allowDecreaseIncrease" cols="6" md="auto" order="4" order-md="4" class="d-flex justify-end">
			<v-btn @click.stop="increasePeriod()" title="Next period" color="primary" variant="tonal" width="56" min-width="56" height="56">
				<v-icon size="28">mdi-chevron-right-circle</v-icon>
			</v-btn>
		</v-col>
	</v-row>
</template>

<script>
import message from "../../components/mixins/message.js";

export default {
	name: "DfPeriod",

	mixins: [ message ],

	props: {
		month: {
			type: String,
			default: "",
			required: true
		},
		year: {
			type: String,
			default: "",
			required: true
		},
		allowPartialSearch: {
			type: Boolean,
			default: true,
			required: false
		},
		allowDecreaseIncrease: {
			type: Boolean,
			default: true,
			required: false
		},
	},

	data() {
		return {
			selectedMonth: this.month,
			selectedYear: this.year,
			ignoreMonth: false,
			ignoreYear: false,
			lowerLimit: 2000,
			upperLimit: 2100,

			monthList: [
				{monthName: "January", monthNumber: "01"},
				{monthName: "February", monthNumber: "02"},
				{monthName: "March", monthNumber: "03"},
				{monthName: "April", monthNumber: "04"},
				{monthName: "May", monthNumber: "05"},
				{monthName: "June", monthNumber: "06"},
				{monthName: "July", monthNumber: "07"},
				{monthName: "August", monthNumber: "08"},
				{monthName: "September", monthNumber: "09"},
				{monthName: "October", monthNumber: "10"},
				{monthName: "November", monthNumber: "11"},
				{monthName: "December", monthNumber: "12"}
			],
		};
	},

	methods: {
		periodChange() {
			if (this.selectedYear.length > 4 || this.isYearOutOfRange() || isNaN(this.selectedYear)) {
				this.$_message_showWarning(`The year must be a four-digit number between ${this.lowerLimit} and ${this.upperLimit}.`);
				return;
			}

			this.$emit("periodChange", this.ignoreMonth ? "" : this.selectedMonth, this.ignoreYear ? "" : this.selectedYear);
		},

		ignoreMonthChange() {
			this.ignoreMonth = !this.ignoreMonth;
			this.periodChange();
		},

		ignoreYearChange() {
			this.ignoreYear = !this.ignoreYear;
			this.periodChange();
		},

		isYearOutOfRange() {
			return this.selectedYear.length === 4 && (this.selectedYear < this.lowerLimit || this.selectedYear > this.upperLimit);
		},

		getYearAppendInnerIcon() {
			return this.ignoreYear ? 'mdi-toggle-switch-off-outline' : 'mdi-toggle-switch-outline'
		},

		getMonthAppendInnerIcon() {
			return this.ignoreMonth ? 'mdi-toggle-switch-off-outline' : 'mdi-toggle-switch-outline'
		},

		decreasePeriod() {
			if (this.selectedMonth && this.selectedYear) {
				let monthIndex = this.monthList.findIndex(month => month.monthNumber === this.selectedMonth);

				if (monthIndex > 0) {
					this.selectedMonth = this.monthList[monthIndex - 1].monthNumber;
				}
				else {
					this.selectedMonth = this.monthList[this.monthList.length - 1].monthNumber;
					this.selectedYear = (Number(this.selectedYear) - 1).toString();
				}

				this.periodChange();
			}
		},

		increasePeriod() {
			if (this.selectedMonth && this.selectedYear) {
				let monthIndex = this.monthList.findIndex(month => month.monthNumber === this.selectedMonth);

				if (monthIndex < this.monthList.length - 1) {
					this.selectedMonth = this.monthList[monthIndex + 1].monthNumber;
				}
				else {
					this.selectedMonth = this.monthList[0].monthNumber;
					this.selectedYear = (Number(this.selectedYear) + 1).toString();
				}

				this.periodChange();
			}
		}
	}
}
</script>

<style scoped>
.switch {
	font-size: 30px;
}
</style>
