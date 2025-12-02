<template>
  <div class="data-table-component">
    <table
      class="dt-table"
      cellspacing="0"
      cellpadding="6"
      border="1"
      width="100%"
    >
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.field">{{ col.label }}</th>
          <th v-if="showActions">Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="item in paginatedItems" :key="item.id">
          <td v-for="col in columns" :key="col.field + '-' + item.id">
             {{ getValue(item, col.field) }}
          </td>

          <td v-if="showActions">
            <slot name="actions" :item="item">
              <button @click="$emit('edit', item.id)">Modifier</button>
              <button @click="$emit('delete', item.id)">Supprimer</button>
            </slot>
          </td>
        </tr>

        <tr v-if="paginatedItems.length === 0">
          <td
            :colspan="columns.length + (showActions ? 1 : 0)"
            style="text-align: center"
          >
            Aucune donnée.
          </td>
        </tr>
      </tbody>
    </table>

    <!-- pagination -->
    <div class="dt-pagination" style="margin-top: 8px">
      <button :disabled="page <= 1" @click="prevPage">Précédent</button>
      <span style="margin: 0 8px">{{ page }} / {{ totalPages }}</span>
      <button :disabled="page >= totalPages" @click="nextPage">Suivant</button>
    </div>
  </div>
</template>

<script>
import { computed, ref } from "vue";

export default {
  name: "DataTableComponent",
  props: {
    columns: {
      type: Array,
      required: true,
    },
    data: {
      type: Array,
      default: () => [],
    },
    itemsPerPage: {
      type: Number,
      default: 10,
    },
    showActions: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    const page = ref(1);

    const totalPages = computed(() =>
      Math.max(
        1,
        Math.ceil((props.data ? props.data.length : 0) / props.itemsPerPage)
      )
    );

    const paginatedItems = computed(() => {
      if (!props.data) return [];
      const start = (page.value - 1) * props.itemsPerPage;
      return props.data.slice(start, start + props.itemsPerPage);
    });

    const prevPage = () => {
      if (page.value > 1) page.value--;
    };
    const nextPage = () => {
      if (page.value < totalPages.value) page.value++;
    };

    const getValue = (obj, field) => {
      if (!field) return "";
      const parts = field.split(".");
      let cur = obj;
      for (let p of parts) {
        if (cur == null) return "";
        cur = cur[p];
      }
      if (typeof cur === "object" && cur !== null) return JSON.stringify(cur);
      return cur;
    };

    return {
      page,
      totalPages,
      paginatedItems,
      prevPage,
      nextPage,
      getValue,
    };
  },
};
</script>

<style scoped>
.dt-table th {
  text-align: left;
  background: #f7f7f7;
}
.dt-table td,
.dt-table th {
  padding: 10px;
}
.dt-pagination button {
  padding: 6px 10px;
}
</style>
