<template>
  <div>
    <!-- Resultados de búsqueda -->
    <v-expand-transition>
      <v-card
        v-if="isSearchActive && filteredProducts.length > 0"
        class="search-results mx-auto mt-2"
        elevation="3"
        max-height="400"
        style="overflow-y: auto"
      >
        <v-list two-line>
          <v-subheader>
            {{ filteredProducts.length }} resultado{{
              filteredProducts.length !== 1 ? 's' : ''
            }}
            encontrado{{ filteredProducts.length !== 1 ? 's' : '' }}
          </v-subheader>

          <v-list-item
            v-for="(product, index) in filteredProducts.slice(0, 5)"
            :key="index"
            @click="scrollToProduct(product)"
          >
            <v-list-item-avatar rounded>
              <v-img :src="product.img.url"></v-img>
            </v-list-item-avatar>

            <v-list-item-content>
              <v-list-item-title>
                <span
                  v-if="searchQuery.trim()"
                  v-html="highlightMatch(product.name)"
                ></span>
                <span v-else>{{ product.name }}</span>
              </v-list-item-title>
              <v-list-item-subtitle>
                <span class="tercero--text font-weight-medium"
                  >${{ product.portion[0].price }}</span
                >
                <span class="mx-1">·</span>
                <span class="grey--text">{{ product.category }}</span>
              </v-list-item-subtitle>
            </v-list-item-content>

            <v-list-item-action>
              <v-btn icon small @click.stop="quickAddToCart(product)">
                <v-icon small color="tercero">mdi-cart-plus</v-icon>
              </v-btn>
            </v-list-item-action>
          </v-list-item>

          <v-divider v-if="filteredProducts.length > 5"></v-divider>

          <v-list-item
            v-if="filteredProducts.length > 5"
            @click="viewAllResults"
          >
            <v-list-item-content class="text-center">
              <v-list-item-title class="tercero--text">
                Ver todos los resultados ({{ filteredProducts.length }})
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-card>
    </v-expand-transition>

    <v-expand-transition>
      <v-card
        v-if="isSearchActive && filteredProducts.length === 0"
        class="search-results mx-auto mt-2"
        elevation="3"
      >
        <v-card-text class="text-center py-5">
          <v-icon size="48" color="grey lighten-1">mdi-magnify-close</v-icon>
          <h3 class="mt-3 grey--text text--darken-1">
            No se encontraron resultados
          </h3>
          <p class="grey--text">
            Intenta con otros términos de búsqueda o filtros
          </p>
          <v-btn text color="tercero" @click="clearSearch"
            >Limpiar búsqueda</v-btn
          >
        </v-card-text>
      </v-card>
    </v-expand-transition>

    <!-- Vista completa de resultados -->
    <v-container v-if="isViewingAllResults" class="main-content-container">
      <v-row>
        <v-col cols="12">
          <div class="d-flex align-center mb-4">
            <h2 class="text-h5 mr-2">Resultados de búsqueda</h2>
            <v-chip color="tercero" outlined small
              >{{ filteredProducts.length }} producto(s)</v-chip
            >
            <v-spacer></v-spacer>
            <v-btn text color="grey" @click="exitSearchResults">
              <v-icon left>mdi-arrow-left</v-icon>
              Volver al menú
            </v-btn>
          </div>

          <v-row class="products-grid">
            <v-col
              v-for="(item, j) in filteredProducts"
              :key="j"
              cols="12"
              sm="6"
              md="4"
              lg="3"
              class="product-item-col"
            >
              <v-card
                class="product-card ma-2 transition-swing"
                :elevation="hoveredProduct === `search-${j}` ? 8 : 2"
                @mouseover="setHovered(`search-${j}`)"
                @mouseleave="setHovered(null)"
              >
                <div class="product-image-container">
                  <v-img
                    :src="item.img.url"
                    height="160"
                    class="product-image"
                    :class="{ 'zoom-effect': hoveredProduct === `search-${j}` }"
                  >
                    <template v-slot:placeholder>
                      <v-row
                        class="fill-height ma-0"
                        align="center"
                        justify="center"
                      >
                        <v-progress-circular
                          indeterminate
                          color="grey lighten-5"
                        ></v-progress-circular>
                      </v-row>
                    </template>
                  </v-img>
                  <div class="product-overlay">
                    <v-chip
                      x-small
                      outlined
                      class="category-chip"
                      color="white"
                    >
                      {{ item.category }}
                    </v-chip>
                  </div>
                </div>

                <v-card-title class="product-title pa-3 pb-0">
                  <span
                    v-if="searchQuery.trim()"
                    v-html="highlightMatch(item.name)"
                  ></span>
                  <span v-else>{{ item.name }}</span>
                </v-card-title>

                <v-card-text class="pa-3 pt-1 pb-0">
                  <p class="product-description text-truncate grey--text">
                    <span
                      v-if="searchQuery.trim()"
                      v-html="highlightMatch(item.description)"
                    ></span>
                    <span v-else>{{ item.description }}</span>
                  </p>

                  <div class="d-flex justify-space-between align-center mt-1">
                    <span class="price-tag tercero--text font-weight-bold">
                      ${{ calculateProductPrice(item) }}
                    </span>

                    <div>
                      <ProductDialog :producto="item" />
                    </div>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
import ProductDialog from '@/components/tienda/ProductDialog'

export default {
  name: 'SearchResults',

  components: {
    ProductDialog,
  },

  computed: {
    ...mapState('sweet', ['searchQuery', 'filteredProducts', 'hoveredProduct']),

    ...mapGetters('sweet', [
      'highlightMatch',
      'isSearchActive',
      'isViewingAllResults',
    ]),
  },

  methods: {
    ...mapActions('sweet', [
      'clearSearch',
      'viewAllResults',
      'exitSearchResults',
      'quickAddToCart',
      'setHoveredProduct',
    ]),

    setHovered(id) {
      this.setHoveredProduct(id)
    },

    calculateProductPrice(product) {
      if (!product || !product.portion || product.portion.length === 0) {
        return '0.00'
      }

      const portionPrice = parseFloat(product.portion[0].price) || 0
      return portionPrice.toFixed(2)
    },

    scrollToProduct(product) {
      this.$store.dispatch('sweet/exitSearchResults')

      // Esperar un poco para que se cierre la vista de resultados
      setTimeout(() => {
        const categoryId = this.slugify(product.category)
        const targetId = 'category-' + categoryId
        const targetElement = document.getElementById(targetId)

        if (targetElement) {
          this.$store.commit('sweet/SET_IS_SCROLLING_CATEGORY', true)

          const offset = 80
          const targetPosition =
            targetElement.getBoundingClientRect().top +
            window.pageYOffset -
            offset

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth',
          })

          // Activar la categoría correspondiente
          this.$store.commit('sweet/SET_ACTIVE_CATEGORY', product.category)

          // Restablecer bandera de desplazamiento
          setTimeout(() => {
            this.$store.commit('sweet/SET_IS_SCROLLING_CATEGORY', false)
          }, 1000)
        }
      }, 100)
    },

    slugify(text) {
      return text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '')
        .replace(/--+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '')
    },
  },
}
</script>

<style scoped>
.search-results {
  border-radius: 8px;
  background-color: #121212;
  z-index: 100;
  max-width: 800px;
}

/* Estilos para las tarjetas de productos */
.product-card {
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  background-color: #121212;
  transition: all 0.3s ease;
}

.product-image-container {
  position: relative;
  overflow: hidden;
}

.product-image {
  transition: transform 0.3s ease;
}

.zoom-effect {
  transform: scale(1.05);
}

.product-overlay {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 1;
}

.product-title {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.2;
  height: 40px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.product-description {
  font-size: 14px;
  line-height: 1.4;
  height: 20px;
  overflow: hidden;
}

.price-tag {
  font-size: 18px;
}

.highlight-text {
  background-color: rgba(216, 150, 27, 0.2);
  color: #d8961b;
  font-weight: 500;
  padding: 1px 2px;
  border-radius: 2px;
}

@media (max-width: 600px) {
  .search-results {
    max-width: 95%;
    margin-left: auto;
    margin-right: auto;
  }

  .product-card {
    margin: 4px !important;
  }
}
</style>
