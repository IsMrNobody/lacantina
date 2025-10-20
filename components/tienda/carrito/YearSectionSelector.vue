<template>
  <v-card flat class="transparent mb-4">
    <v-card-title class="px-0 pt-0">
      <h3 class="subtitle-1 grey--text text--lighten-1">
        Información académica
      </h3>
    </v-card-title>
    <v-card-text class="px-0 py-2">
      <v-row dense>
        <v-col cols="12" sm="6">
          <v-select
            :value="year"
            @input="updateYear"
            :items="years"
            label="Selecciona Año"
            outlined
            dense
            hide-details="auto"
            class="year-select"
          >
            <template v-slot:prepend-inner>
              <v-icon small color="grey darken-2">mdi-calendar</v-icon>
            </template>
          </v-select>
        </v-col>
        <v-col cols="12" sm="6">
          <v-select
            :value="section"
            @input="updateSection"
            :items="sections"
            label="Selecciona Sección"
            outlined
            dense
            hide-details="auto"
            class="section-select"
          >
            <template v-slot:prepend-inner>
              <v-icon small color="grey darken-2">mdi-alpha-s-box</v-icon>
            </template>
          </v-select>
        </v-col>
      </v-row>
    </v-card-text>
    <v-divider class="mt-0 mb-2"></v-divider>
  </v-card>
</template>

<script>
export default {
  props: {
    year: {
      type: String,
      default: '',
    },
    section: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      years: ['2021', '2022', '2023', '2024'],
      sections: ['A', 'B', 'C', 'D', 'E'],
    }
  },
  methods: {
    updateYear(value) {
      this.$emit('update:year', value)
    },
    updateSection(value) {
      this.$emit('update:section', value)
    },
  },
}
</script>

<style scoped>
.year-select,
.section-select {
  transition: all 0.3s ease;
}

.year-select:hover,
.section-select:hover {
  transform: translateY(-2px);
}

@media (max-width: 600px) {
  .year-select,
  .section-select {
    margin-bottom: 12px;
  }
}
</style>
