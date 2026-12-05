<template>
	<v-data-table
		:headers="headers"
		:items="collection"
		:search="search"
		:items-per-page="10"
		item-value="identity"
		density="comfortable"
		no-data-text="No results found."
		hover
	>
		<template v-slot:top>
			<v-text-field v-model="search" label="Filter" prepend-inner-icon="mdi-magnify" variant="outlined" density="compact" hide-details clearable class="mb-4" />
		</template>

		<template v-slot:[`item.identity`]="{ item }">
			<span :title="item.identity">{{ item.identity?.split("-")[0] }}</span>
		</template>

		<template v-slot:[`item.email`]="{ value }">
			<a v-if="value" :href="`mailto:${value}`">{{ value }}</a>
		</template>

		<template v-slot:[`item.website`]="{ value }">
			<a v-if="value" :href="websiteUrl(value)" target="_blank" rel="noopener noreferrer">{{ value }}</a>
		</template>

		<template v-slot:[`item.actions`]="{ item }">
			<v-menu>
				<template v-slot:activator="{ props }">
					<v-btn v-bind="props" variant="text" icon="mdi-menu" />
				</template>
				<v-list width="150">
					<v-list-item @click="$emit('accessEdition', item)" title="Edit" append-icon="mdi-file-document-edit-outline" />
					<v-list-item @click="$emit('executeExclusion', item)" title="Delete" append-icon="mdi-trash-can-outline" />
				</v-list>
			</v-menu>
		</template>

		<template v-slot:bottom>
			<v-footer app class="pa-0">
				<v-data-table-footer :items-per-page-options="itemsPerPageOptions" class="w-100" />
			</v-footer>
		</template>
	</v-data-table>
</template>

<script>
export default {
	name: "BrandResult",

	props: {
		collection: {
			type: Array,
			required: true
		}
	},

	data() {
		return {
			search: "",
			headers: [
				{ title: "Identity", key: "identity", cellProps: { class: "df-identity" } },
				{ title: "Name", key: "name", align: "start" },
				{ title: "Email", key: "email", align: "start" },
				{ title: "Website", key: "website", align: "start" },
				{ title: "", key: "actions", align: "end", sortable: false }
			],
			itemsPerPageOptions: [
				{ value: 10, title: "10" },
				{ value: 15, title: "15" },
				{ value: 50, title: "50" },
				{ value: 100, title: "100" },
				{ value: -1, title: "All" }
			]
		};
	},

	methods: {
		websiteUrl(website) {
			return /^https?:\/\//i.test(website) ? website : `https://${website}`;
		}
	}
};
</script>
