<template>
  <v-row justify="center">
    <v-dialog
      v-model="dialog"
      hide-overlay
      fullscreen
      transition="dialog-bottom-transition"
    >
      <template #activator="{ on, attrs }">
        <!-- Botón plus que añade al carrito sin abrir el diálogo -->
        <v-btn
          absolute
          color="tercero"
          right
          small
          dark
          class="quick-add-btn"
          @click.stop="quickAddToCart"
        >
          <v-icon color="secondary">mdi-plus</v-icon>
        </v-btn>

        <!-- Div invisible que cubre toda la tarjeta para abrir el diálogo -->
        <div
          class="card-overlay"
          v-bind="attrs"
          v-on="on"
          @click="value2(0)"
        ></div>
      </template>

      <div class="product-dialog-container">
        <v-card flat class="product-card mx-auto" elevation="10">
          <!-- Header con imagen de fondo y botón de cierre -->
          <div class="product-header">
            <v-img
              :src="producto.img.url"
              height="280px"
              class="product-image"
              gradient="to top, rgba(14,16,17,0.9), rgba(14,16,17,0.3)"
            >
              <div class="d-flex flex-column fill-height">
                <v-card-title class="pa-0">
                  <v-btn
                    icon
                    dark
                    class="close-btn ma-2"
                    @click="dialog = false"
                  >
                    <v-icon>mdi-close</v-icon>
                  </v-btn>
                </v-card-title>
                <v-spacer></v-spacer>
                <v-card-title class="product-title pa-4">
                  <h2 class="white--text">{{ producto.name }}</h2>
                </v-card-title>
              </div>
            </v-img>
          </div>

          <v-card-text class="product-info pa-4">
            <!-- Sección de porciones -->
            <div class="portion-section mb-4">
              <h3 class="subtitle-1 grey--text text--lighten-1 mb-2">
                Selecciona tu porción:
              </h3>
              <v-chip-group
                v-model="selection"
                active-class="secondary white--text"
                mandatory
              >
                <v-chip
                  v-for="(chip, i) in producto.portion"
                  :key="i"
                  class="portion-chip"
                  :ripple="false"
                  outlined
                  @click="value2(i)"
                >
                  {{ chip.title }}
                  <span class="ml-1 font-weight-light">+${{ chip.price }}</span>
                </v-chip>
              </v-chip-group>
              <p
                v-if="chipInfo"
                class="caption grey--text text--lighten-1 mt-2"
              >
                {{ chipInfo.description }}
              </p>
            </div>

            <!-- Sección de descripción -->
            <div class="description-section mb-4">
              <div class="d-flex align-center">
                <h3 class="subtitle-1 grey--text text--lighten-1">
                  Descripción
                </h3>
                <v-divider class="mx-2"></v-divider>
              </div>
              <p class="body-2 grey--text mt-2">{{ producto.description }}</p>
            </div>

            <!-- Sección de ingredientes -->
            <div class="ingredients-section mb-4" v-if="producto.ingredients">
              <div class="d-flex align-center">
                <h3 class="subtitle-1 grey--text text--lighten-1">
                  Ingredientes
                </h3>
                <v-divider class="mx-2"></v-divider>
              </div>
              <p class="body-2 grey--text text--lighten-2 mt-2">
                {{ producto.ingredients }}
              </p>
            </div>
          </v-card-text>

          <!-- Footer con precio y botón de agregar -->
          <v-divider></v-divider>
          <v-card-actions class="product-footer pa-4">
            <div class="price-container">
              <div class="overline grey--text">Precio</div>
              <div class="price-tag">
                <span class="tercero--text text-h5 font-weight-bold"
                  >${{ formattedTotal }}</span
                >
              </div>
            </div>
            <v-spacer></v-spacer>
            <v-btn
              color="tercero"
              rounded
              elevation="2"
              x-large
              class="add-button"
              @click="addCart()"
            >
              <v-icon left>mdi-cart-plus</v-icon>
              Agregar
            </v-btn>
          </v-card-actions>
        </v-card>
      </div>
    </v-dialog>
  </v-row>
</template>

<script>
import { success } from '~/plugins/sweetAlert'
export default {
  props: {
    producto: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      selection: 0,
      dialog: false,
      chipInfo: '',
      total: 0,
      formattedTotal: '0.01',
    }
  },
  created() {
    // Inicializar el precio y la información de la porción cuando el componente se crea
    this.initializeProduct()
  },
  methods: {
    initializeProduct() {
      // Verificar que los datos del producto estén disponibles antes de inicializar
      if (
        this.producto &&
        this.producto.portion &&
        this.producto.portion.length > 0
      ) {
        this.value2(0)
      }
    },
    quickAddToCart(event) {
      // Agregar al carrito sin abrir el diálogo
      if (event) {
        event.stopPropagation() // Detener la propagación para evitar abrir el diálogo
      }

      // Asegurarse de que tengamos datos válidos
      if (
        !this.producto ||
        !this.producto.portion ||
        this.producto.portion.length === 0 ||
        !this.producto.stock
      ) {
        alert('Producto Agotado')
        return
      }

      const defaultPortion = this.producto.portion[0]
      const portionPrice = parseFloat(defaultPortion.price) || 0
      const totalPrice = Math.round(portionPrice * 100) / 100

      const data = {
        ...this.producto,
        price: totalPrice,
        totalProducto: totalPrice,
        selectedPortion: defaultPortion,
        cantidad: 1,
      }

      this.$store.dispatch('carrito/addToCar', data)
      success.fire('¡Añadido al carrito!')
    },
    value2(id) {
      if (
        !this.producto ||
        !this.producto.portion ||
        this.producto.portion.length <= id
      ) {
        return
      }

      const prod = this.producto.portion[id]
      this.chipInfo = prod

      // Convertir a números para asegurar una suma aritmética
      const portionPrice = parseFloat(prod.price) || 0

      // Realizar la suma como números
      this.total = Math.round(portionPrice * 100) / 100
      // Formatear para mostrar en la UI
      this.formattedTotal = this.total.toFixed(2)
    },
    addCart() {
      if (!this.producto.stock) {
        alert('Agotado')
        return
      }
      const data = {
        ...this.producto,
        price: this.total,
        totalProducto: this.total,
        selectedPortion: this.chipInfo,
        cantidad: 1,
      }
      this.$store.dispatch('carrito/addToCar', data)
      this.dialog = false
      success.fire('¡Añadido al carrito!')
    },
  },
}
</script>

<style scoped>
.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  cursor: pointer;
  z-index: 1;
}

.quick-add-btn {
  z-index: 2; /* Asegura que esté por encima del overlay */
  transition: transform 0.2s;
}

.quick-add-btn:hover {
  transform: scale(1.1);
}

.product-dialog-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 16px;
  background-color: rgba(0, 0, 0, 0.7);
}

.product-card {
  max-width: 500px;
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background-color: #0e1011;
}

.product-header {
  position: relative;
}

.close-btn {
  background-color: rgba(14, 16, 17, 0.7);
  backdrop-filter: blur(3px);
}

.product-title {
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.6);
}

.product-image {
  position: relative;
}

.portion-chip {
  margin-right: 8px;
  transition: all 0.2s ease;
}

.portion-chip:hover {
  transform: translateY(-2px);
}

.add-button {
  font-weight: bold;
  letter-spacing: 0.5px;
}

.price-tag {
  display: flex;
  align-items: center;
}

.product-footer {
  background-color: #161a1c;
}

@media (max-width: 600px) {
  .product-card {
    max-width: 100%;
    height: 100%;
    border-radius: 0;
  }

  .product-dialog-container {
    padding: 0;
  }
}
</style>
