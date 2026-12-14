<template>
	<df-result-layout :collection-length="collection ? collection.length : 0">
		<span v-for="objective in collection" :key="objective.identity">
			<span v-for="objectiveMovement in objective.objectiveMovementList" :key="objectiveMovement.identity">
				<v-card v-if="objectiveMovement.props.isInPeriod && objectiveMovement.props.isNewHeader" :title="toBrasilianDate(objectiveMovement.paymentDate)" class="mb-4" color="primary" prepend-icon="mdi-clock" />

				<v-card v-if="objectiveMovement.props.isInPeriod" variant="outlined" border="sm opacity-20" class="mb-4">
					<v-card-title class="d-flex align-center">
						<span>
							<v-icon icon="mdi-circle" color="purple" size="20" /> {{ traceAccount(objectiveMovement.accountSource) }}
							<v-icon icon="mdi-arrow-right-thin" /> {{ objective.description }}: R$ {{ currency(objectiveMovement.value) }}
						</span>

						<v-spacer />
						<v-menu>
							<template v-slot:activator="{ props }">
								<v-btn v-bind="props" variant="text" icon="mdi-menu" />
							</template>
							<v-list width="150">
								<v-list-item @click="$emit('accessEdition', objective)" title="Edit" append-icon="mdi-file-document-edit-outline" />
								<v-list-item @click="$emit('executeExclusion', item)" title="Delete" append-icon="mdi-trash-can-outline" />
							</v-list>
						</v-menu>
					</v-card-title>

					<v-divider />

					<v-card-text>
						<v-row dense class="mb-1">
							<v-col cols="12">
								<df-output-text class="text-left" label="Source">{{ traceAccount(objectiveMovement.accountSource) }}</df-output-text>
							</v-col>
							<v-col cols="6" sm="4" md="3" lg>
								<df-output-text class="text-left" label="Identity">{{ objectiveMovement.identity }}</df-output-text>
							</v-col>
							<v-col cols="6" sm="4" md="3" lg>
								<df-output-text class="text-left" label="Registration Date">{{ toBrasilianDate(objectiveMovement.registrationDate) }}</df-output-text>
							</v-col>
							<v-col cols="6" sm="4" md="3" lg>
								<df-output-text class="text-left" label="Due Date">{{ toBrasilianDate(objectiveMovement.dueDate) }}</df-output-text>
							</v-col>
							<v-col cols="6" sm="4" md="3" lg>
								<df-output-text class="text-left" label="Payment Date">{{ toBrasilianDate(objectiveMovement.paymentDate) }}</df-output-text>
							</v-col>
							<v-col cols="6" sm="4" md="3" lg>
								<df-output-text class="text-left" label="Installment">{{ objectiveMovement.installment }} (of {{ objective.installmentAmount }})</df-output-text>
							</v-col>
							<v-col cols="6" sm="4" md="3" lg>
								<df-output-text class="text-left" label="Payment Method">{{ objectiveMovement.paymentMethod ? objectiveMovement.paymentMethod.name : "" }}</df-output-text>
							</v-col>
							<v-col cols="6" sm="4" md="3" lg>
								<df-output-text class="text-left" label="Location">{{ objective.location ? objective.location.name : "" }}</df-output-text>
							</v-col>
						</v-row>

						<v-expansion-panels variant="accordion" multiple>
							<v-expansion-panel title="Movements">
								<v-expansion-panel-text>
									<objective-movement-result :collection="objective.objectiveMovementList" />
								</v-expansion-panel-text>
							</v-expansion-panel>
							<v-expansion-panel title="Items">
								<v-expansion-panel-text>
									<objective-item-result :collection="objective.objectiveItemList" :total-movements="calculateMovementsTotal(objective.objectiveMovementList)" />
								</v-expansion-panel-text>
							</v-expansion-panel>
						</v-expansion-panels>
					</v-card-text>
				</v-card>
			</span>
		</span>
	</df-result-layout>
</template>

<script lang="js">
import DfResultLayout from "@/components/df-layout/ResultLayout.vue";

import DfOutputText from "@/components/df-output/OutputText.vue";

import ObjectiveItemResult from "@/pages/transaction/objective/ObjectiveItemResult.vue";
import ObjectiveMovementResult from "@/pages/transaction/objective/ObjectiveMovementResult.vue";

import { currency, traceAccount, toBrasilianDate } from '@/utils/filters.js';
import { calculateMovementsTotal } from '@/utils/calculation.js';

export default {
	name: "ObjectiveResult",

	components: { DfResultLayout, DfOutputText, ObjectiveItemResult, ObjectiveMovementResult },

	props: {
		collection: {
			type: Array,
			required: true,
			default: () => []
		}
	},

	data() {
		return {
			search: "",
			grupo: ""
		};
	},

	methods: {
		currency,
		traceAccount,
		toBrasilianDate,
		calculateMovementsTotal,

		getNewHeader(data) {
			if (this.grupo != data) {
				this.grupo = data;
				return true;
			}

			return false;
		}
	}
};
</script>
