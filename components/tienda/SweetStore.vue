<template>
  <div class="sweet-store">
    <Banner class="store-banner" :merchant="merchant" />

    <!-- Barra de búsqueda y resultados -->
    <SearchBar />
    <SearchResults />

    <!-- Categorías y productos -->
    <ProductCategories v-if="!isViewingAllResults" />

    <!-- Botón flotante para ir arriba -->
    <!-- <v-btn
    v-show="showScrollToTop"
    fab
    fixed
    bottom
    right
      color="tercero"
      elevation="4"
      class="back-to-top-btn"
      @click="scrollToTop"
    >
      <v-icon color="secondary">mdi-arrow-up</v-icon>
    </v-btn> -->
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import Banner from '@/components/tienda/Banner'
import SearchBar from '@/components/tienda/SearchBar'
import SearchResults from '@/components/tienda/SearchResults'
import ProductCategories from '@/components/tienda/ProductCategories'

export default {
  components: {
    Banner,
    SearchBar,
    SearchResults,
    ProductCategories,
  },

  data() {
    return {
      showScrollToTop: false,
    }
  },

  computed: {
    ...mapState({
      merchant: (state) => state.merchant,
    }),

    ...mapGetters('sweet', ['isViewingAllResults']),
  },

  mounted() {
    // Configurar el observador para mostrar/ocultar el botón de scroll
    window.addEventListener('scroll', this.handleScroll)
  },

  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },

  methods: {
    handleScroll() {
      this.showScrollToTop = window.scrollY > 300
    },

    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    },
  },
}
</script>

<style scoped>
.sweet-store {
  position: relative;
  padding-bottom: 60px;
}

.store-banner {
  margin-top: -25px;
}

/* Botón para volver arriba */
.back-to-top-btn {
  z-index: 100;
  margin-bottom: 70px;
  opacity: 0.9;
  transition: all 0.3s ease;
}

.back-to-top-btn:hover {
  transform: translateY(-5px);
  opacity: 1;
}
</style>
