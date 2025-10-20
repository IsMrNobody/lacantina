<template>
  <div>
    <!-- Barra de búsqueda flotante -->
    <v-container class="search-container pa-0">
      <v-card elevation="3" class="search-card mx-auto">
        <v-row no-gutters align="center">
          <v-col cols="auto" class="pl-3">
            <v-icon color="grey">mdi-magnify</v-icon>
          </v-col>
          <v-col>
            <v-text-field
              v-model="searchQuery"
              solo
              placeholder="Buscar productos..."
              hide-details
              outlined
              dense
              flat
              single-line
              background-color="transparent"
              class="search-field"
              clearable
              autocomplete="off"
              @input="handleInputChange"
              @click:clear="clearSearch"
            ></v-text-field>
          </v-col>
          <v-col cols="auto">
            <v-btn text class="ml-0" color="tercero" @click="toggleFilters">
              <v-icon>{{
                openFilters ? 'mdi-filter-off' : 'mdi-filter'
              }}</v-icon>
            </v-btn>
          </v-col>
        </v-row>
      </v-card>

      <!-- Panel de filtros avanzados -->
      <v-expand-transition>
        <v-card
          v-if="openFilters"
          class="filter-panel mx-auto mt-2"
          elevation="3"
        >
          <v-card-text>
            <v-row>
              <v-col cols="12" sm="6">
                <v-select
                  v-model="priceRange"
                  :items="priceRanges"
                  label="Rango de precio"
                  dense
                  outlined
                  hide-details
                  class="mb-3"
                ></v-select>
              </v-col>
              <v-col cols="12" sm="6">
                <v-select
                  v-model="selectedCategories"
                  :items="uniqueCategories"
                  label="Categorías"
                  multiple
                  chips
                  small-chips
                  deletable-chips
                  dense
                  outlined
                  hide-details
                  class="mb-3"
                ></v-select>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="12">
                <v-checkbox
                  v-model="onlyAvailable"
                  label="Solo mostrar disponibles"
                  hide-details
                  dense
                  class="mt-0"
                ></v-checkbox>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="12" class="text-right">
                <v-btn text color="grey" @click="resetFilters"
                  >Restablecer</v-btn
                >
                <v-btn color="tercero" class="ml-2" @click="applyFilters"
                  >Aplicar</v-btn
                >
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-expand-transition>
    </v-container>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  name: 'SearchBar',

  data() {
    return {
      openFilters: false,
    }
  },

  computed: {
    ...mapState({
      priceRanges: (state) => state.sweet.priceRanges,
    }),

    searchQuery: {
      get() {
        return this.$store.state.sweet.searchQuery
      },
      set(value) {
        this.$store.commit('sweet/SET_SEARCH_QUERY', value)
      },
    },

    priceRange: {
      get() {
        return this.$store.state.sweet.priceRange
      },
      set(value) {
        this.$store.commit('sweet/SET_PRICE_RANGE', value)
      },
    },

    selectedCategories: {
      get() {
        return this.$store.state.sweet.selectedCategories
      },
      set(value) {
        this.$store.commit('sweet/SET_SELECTED_CATEGORIES', value)
      },
    },

    onlyAvailable: {
      get() {
        return this.$store.state.sweet.onlyAvailable
      },
      set(value) {
        this.$store.commit('sweet/SET_ONLY_AVAILABLE', value)
      },
    },

    uniqueCategories() {
      return this.$store.getters['sweet/uniqueCategories']
    },
  },

  methods: {
    ...mapActions('sweet', ['handleSearch', 'resetFilters', 'clearSearch']),

    toggleFilters() {
      this.openFilters = !this.openFilters
    },

    handleInputChange() {
      this.handleSearch()
    },

    applyFilters() {
      this.handleSearch()
    },
  },
}
</script>

<style scoped>
/* Barra de búsqueda */
.search-container {
  position: relative;
  margin-top: -20px;
  z-index: 10;
  max-width: 800px;
}

.search-card {
  border-radius: 8px;
  background-color: #121212;
  overflow: hidden;
}

.search-field ::v-deep .v-input__slot {
  min-height: 48px !important;
  /* box-shadow: none !important; */
}

.filter-panel {
  border-radius: 8px;
  background-color: #121212;
  overflow: hidden;
}

@media (max-width: 600px) {
  .search-container {
    margin-top: -10px;
    max-width: 95%;
  }

  .filter-panel {
    max-width: 95%;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
