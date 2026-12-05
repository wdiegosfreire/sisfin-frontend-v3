<template>
	<v-dialog v-model="appStore.globalDialog" width="800">
		<v-card class="mb-3">
			<v-toolbar>
				<v-toolbar-title>
					<span v-if="this.location.identity">Edit Location</span>
					<span v-else>New Location</span>
				</v-toolbar-title>
			</v-toolbar>

			<v-card-text>
				<v-row dense>
					<v-col v-if="location.identity" cols="12">
						<v-text-field label="Identity" readonly v-model="location.identity" />
					</v-col>
					<v-col cols="12">
						<v-text-field label="Name" v-model="location.name" autofocus />
					</v-col>
					<v-col cols="12">
						<v-text-field label="Note" v-model="location.note" />
					</v-col>
				</v-row>
			</v-card-text>

			<v-card-actions>
				<v-btn v-if="this.location.identity" width="150" @click="executeEdition" variant="tonal" color="primary">Confirm</v-btn>
				<v-btn v-else width="150" @click="executeRegistration" variant="tonal" color="primary">Confirm</v-btn>

				<v-btn width="150" @click="cleanForm" variant="tonal">Clear</v-btn>
				<v-btn width="150" @click="$emit('closeForm', location)" variant="tonal">Close</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<script>
import { useAppStore } from '@/stores/app';

import message from "@/components/mixins/message.js";

export default {
	name: "LocationForm",

	mixins: [ message],

	props: {
		formData: {
			type: Object,
			required: true
		}
	},

	data() {
		return {
			location: this.formData
		}
	},

	methods: {
		executeRegistration() {
			if (this.isMissingRequiredFields()) {
				return;
			}

			this.$emit('executeRegistration', this.location);
		},

		executeEdition() {
			if (this.isMissingIdentity() || this.isMissingRequiredFields()) {
				return;
			}

			this.$emit('executeEdition', this.location);
		},

		isMissingIdentity() {
			if (!this.location.identity) {
				this.$_message_showRequired("Missing location identity.");
				return true;
			}

			return false;
		},

		isMissingRequiredFields() {
			if (!this.location.name || !this.location.name.trim()) {
				this.$_message_showRequired("Mising location name.");
				return true;
			}

			return false;
		},

		cleanForm() {
			if (!this.location.identity) {
				this.location.name = "";
			}

			this.location.note = "";
		}
	},

	computed: {
		appStore() {
			return useAppStore()
		},
	}
};
</script>
