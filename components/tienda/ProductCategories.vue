<template>
  <div>
    <!-- Categorías y Productos -->
    <v-container class="main-content-container">
      <!-- Contenedor principal -->
      <v-row>
        <!-- Panel lateral de categorías en pantallas medianas y grandes -->
        <v-col cols="12" md="3" lg="2" class="pr-md-0 d-none d-md-block">
          <v-card flat class="transparent categories-sidebar">
            <v-list rounded class="categories-list">
              <v-list-item-group
                v-model="activeCategory"
                mandatory
                color="tercero"
                @change="scrollToCategory"
              >
                <v-list-item
                  v-for="(category, i) in uniqueCategories"
                  :key="i"
                  :value="category"
                  class="category-item"
                >
                  <v-list-item-avatar rounded class="mr-3">
                    <v-icon
                      :color="activeCategory === category ? 'tercero' : 'grey'"
                      >{{ getCategoryIcon(category) }}</v-icon
                    >
                  </v-list-item-avatar>
                  <v-list-item-content>
                    <v-list-item-title
                      class="category-title"
                      :class="{
                        'font-weight-bold': activeCategory === category,
                      }"
                      >{{ category }}</v-list-item-title
                    >
                  </v-list-item-content>
                  <v-list-item-action v-if="activeCategory === category">
                    <v-icon color="tercero">mdi-chevron-right</v-icon>
                  </v-list-item-action>
                </v-list-item>
              </v-list-item-group>
            </v-list>
          </v-card>
        </v-col>

        <!-- Categorías horizontales para móviles -->
        <v-col cols="12" class="d-md-none px-0 sticky-categories">
          <v-card flat class="categories-scroll-container">
            <div class="categories-scroll">
              <v-chip-group
                v-model="selectedCategoryIndex"
                mandatory
                active-class="primary--text"
                @change="handleCategoryChange"
              >
                <v-chip
                  v-for="(category, i) in uniqueCategories"
                  :key="i"
                  :value="i"
                  filter
                  outlined
                  class="category-chip"
                >
                  <v-icon left size="small">{{
                    getCategoryIcon(category)
                  }}</v-icon>
                  {{ category }}
                </v-chip>
              </v-chip-group>
            </div>
          </v-card>
        </v-col>

        <!-- Contenido principal con productos -->
        <v-col cols="12" md="9" lg="10">
          <v-row>
            <v-col
              v-for="(category, i) in uniqueCategories"
              :key="i"
              cols="12"
              :id="`category-${slugify(category)}`"
            >
              <!-- Título de la categoría -->
              <div class="category-header">
                <v-badge
                  color="tercero"
                  inline
                  class="category-badge"
                  :content="filteredProductsByCategory(category).length"
                >
                  <h2 class="category-name">{{ category }}</h2>
                </v-badge>
                <v-divider class="ml-4"></v-divider>
              </div>

              <!-- Grid de productos -->
              <v-row class="products-grid">
                <v-col
                  v-for="(item, j) in filteredProductsByCategory(category)"
                  :key="`${i}-${j}`"
                  cols="12"
                  sm="6"
                  md="4"
                  lg="3"
                  class="product-item-col"
                >
                  <v-card
                    class="product-card ma-2 transition-swing"
                    :elevation="hoveredProduct === `cat-${i}-${j}` ? 8 : 2"
                    @mouseover="setHovered(`cat-${i}-${j}`)"
                    @mouseleave="setHovered(null)"
                  >
                    <div class="product-image-container">
                      <v-img
                        :src="item.img.url"
                        height="160"
                        class="product-image"
                        :class="{
                          'zoom-effect': hoveredProduct === `cat-${i}-${j}`,
                        }"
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
                          v-if="item.stock"
                          x-small
                          color="success"
                          class="availability-chip mr-1"
                        >
                          Disponible {{ item.stock }}
                        </v-chip>
                        <v-chip
                          v-else
                          x-small
                          color="error"
                          class="availability-chip mr-1"
                        >
                          Agotado
                        </v-chip>
                      </div>
                    </div>

                    <v-card-title class="product-title pa-3 pb-0">
                      {{ item.name }}
                    </v-card-title>

                    <v-card-text class="pa-3 pt-1 pb-0">
                      <p class="product-description text-truncate grey--text">
                        {{ item.description }}
                      </p>

                      <div
                        class="d-flex justify-space-between align-center mt-1"
                      >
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
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions, mapMutations } from 'vuex'
import ProductDialog from '@/components/tienda/ProductDialog'

export default {
  name: 'ProductCategories',

  components: {
    ProductDialog,
  },

  data() {
    return {
      selectedCategoryIndex: 0,
    }
  },

  computed: {
    ...mapState('sweet', [
      'activeCategory',
      'hoveredProduct',
      'onlyAvailable',
      'isScrollingCategory',
    ]),

    ...mapGetters('sweet', [
      'uniqueCategories',
      'filteredProductsByCategory',
      'getCategoryIcon',
    ]),
  },

  watch: {
    activeCategory(newCategory) {
      if (!this.isScrollingCategory) {
        this.scrollToCategory(newCategory)
      }

      // Actualizar el índice seleccionado en el chip group
      const index = this.uniqueCategories.findIndex(
        (cat) => cat === newCategory
      )
      if (index !== -1 && this.selectedCategoryIndex !== index) {
        this.selectedCategoryIndex = index
      }
    },
  },

  mounted() {
    // Establecer la categoría inicial al montar el componente
    if (this.uniqueCategories.length > 0 && !this.activeCategory) {
      this.setActiveCategory(this.uniqueCategories[0])
    }

    // Escuchar el evento de desplazamiento para actualizar la categoría activa
    window.addEventListener('scroll', this.handleScroll)
  },

  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },

  methods: {
    ...mapMutations('sweet', [
      'SET_ACTIVE_CATEGORY',
      'SET_IS_SCROLLING_CATEGORY',
    ]),

    ...mapActions('sweet', ['setHoveredProduct']),

    setActiveCategory(category) {
      this.SET_ACTIVE_CATEGORY(category)
    },

    setHovered(id) {
      this.setHoveredProduct(id)
    },

    handleCategoryChange(index) {
      if (index !== null && this.uniqueCategories[index]) {
        this.setActiveCategory(this.uniqueCategories[index])
      }
    },

    calculateProductPrice(product) {
      if (!product || !product.portion || product.portion.length === 0) {
        return '0.00'
      }

      const portionPrice = parseFloat(product.portion[0].price) || 0
      return portionPrice.toFixed(2)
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

    scrollToCategory(category) {
      // Si es un índice, convertirlo a la categoría correspondiente
      let targetCategory = category
      if (typeof category !== 'string') {
        const index = Number(category)
        if (!isNaN(index) && this.uniqueCategories[index]) {
          targetCategory = this.uniqueCategories[index]
        } else {
          return
        }
      }

      this.SET_IS_SCROLLING_CATEGORY(true)

      setTimeout(() => {
        const categoryId = this.slugify(targetCategory)
        const targetElement = document.getElementById(`category-${categoryId}`)

        if (targetElement) {
          const offset = 120
          const targetPosition =
            targetElement.getBoundingClientRect().top +
            window.pageYOffset -
            offset

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth',
          })

          // Restablecer bandera después del desplazamiento
          setTimeout(() => {
            this.SET_IS_SCROLLING_CATEGORY(false)
          }, 1000)
        } else {
          this.SET_IS_SCROLLING_CATEGORY(false)
        }
      }, 50)
    },

    handleScroll() {
      if (this.isScrollingCategory) return

      // Obtener posiciones de todas las secciones de categoría
      const categoryElements = this.uniqueCategories
        .map((cat) => {
          const id = `category-${this.slugify(cat)}`
          const el = document.getElementById(id)
          return { category: cat, element: el }
        })
        .filter((item) => item.element)

      if (categoryElements.length === 0) return

      // Calcular qué categoría está más cerca de la parte superior visible
      const scrollPosition = window.scrollY + 150 // Offset para mejor detección

      let closestCategory = categoryElements[0].category
      let minDistance = Infinity

      categoryElements.forEach(({ category, element }) => {
        const distance = Math.abs(
          element.getBoundingClientRect().top +
            window.pageYOffset -
            scrollPosition
        )

        if (distance < minDistance) {
          minDistance = distance
          closestCategory = category
        }
      })

      // Actualizar la categoría activa si es diferente
      if (closestCategory !== this.activeCategory) {
        this.SET_IS_SCROLLING_CATEGORY(true)
        this.setActiveCategory(closestCategory)

        // Restablecer la bandera después de un corto tiempo
        setTimeout(() => {
          this.SET_IS_SCROLLING_CATEGORY(false)
        }, 200)
      }
    },
  },
}
</script>

<style scoped>
/* Estilos para categorías */
.categories-sidebar {
  position: sticky;
  top: 80px;
}

.categories-list {
  background-color: transparent;
}

.category-item {
  border-radius: 8px;
  margin-bottom: 4px;
  transition: all 0.2s ease;
}

.category-title {
  font-size: 14px;
  transition: all 0.2s ease;
}

.sticky-categories {
  position: sticky;
  top: 0;
  z-index: 5;
  background-color: rgba(14, 16, 17, 0.95);
  backdrop-filter: blur(10px);
}

.categories-scroll-container {
  overflow-x: auto;
  white-space: nowrap;
  padding: 12px 16px;
  scrollbar-width: none; /* Firefox */
}

.categories-scroll-container::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}

.categories-scroll {
  display: inline-flex;
  padding-bottom: 4px;
}

.category-chip {
  margin-right: 8px;
  transition: transform 0.2s;
}

.category-chip:hover {
  transform: translateY(-2px);
}

/* Encabezado de categoría */
.category-header {
  display: flex;
  align-items: center;
  margin: 36px 0 16px 0;
}

.category-badge {
  flex-shrink: 0;
}

.category-name {
  font-size: 22px;
  font-weight: 500;
  margin: 0;
  padding-right: 8px;
}

/* Tarjetas de productos */
.products-grid {
  margin-top: 8px;
}

.product-item-col {
  transition: transform 0.2s;
}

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
  right: 8px;
  z-index: 1;
}

.availability-chip {
  font-size: 10px;
  height: 20px !important;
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

@media (max-width: 600px) {
  .category-header {
    margin: 24px 0 8px 0;
  }

  .category-name {
    font-size: 18px;
  }

  .product-card {
    margin: 4px !important;
  }
}
</style>
