<template>
  <v-row justify="end">
    <v-dialog
      v-model="dialogo"
      fullscreen
      hide-overlay
      transition="dialog-bottom-transition"
    >
      <template #activator="{ on, attrs }">
        <v-badge
          :content="itemCount"
          :value="itemCount"
          overlap
          color="green"
          class="mr-8"
        >
          <v-icon v-bind="attrs" @click="seeCar()" v-on="on">mdi-cart</v-icon>
        </v-badge>
      </template>
      <v-card color="primary">
        <v-toolbar dark color="secondary">
          <v-btn icon dark @click="close()">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-toolbar-title>Mi Pedido</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-chip color="tercero" class="ml-2">{{ itemCount }} Agregado</v-chip>
        </v-toolbar>
        <v-container>
          <v-row>
            <v-col>
              <v-btn
                v-show="verForm"
                text
                large
                light
                color="primary"
                @click="seeCar()"
              >
                <v-icon>mdi-arrow-left</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <FormOrder v-if="verForm" :total="totalWithDelivery" />

          <v-card
            v-if="verCarro"
            max-width="600"
            class="mx-auto rounded-lg elevation-3"
            color="primary"
          >
            <v-card-title
              class="d-flex justify-center subtitle-1 font-weight-bold"
            >
              Mi Pedido
            </v-card-title>

            <v-divider></v-divider>

            <v-list class="py-0">
              <v-list-item
                v-for="(car, i) in carrito"
                :key="i"
                class="px-4 py-2"
              >
                <v-list-item-avatar tile size="60" class="rounded-lg">
                  <v-img
                    :src="car.img.url"
                    height="100%"
                    width="100%"
                    class="rounded-lg"
                  ></v-img>
                </v-list-item-avatar>

                <v-list-item-content>
                  <v-list-item-title class="subtitle-2 font-weight-medium">
                    {{ car.name }}
                  </v-list-item-title>
                  <v-list-item-subtitle
                    class="caption grey--text text--lighten-1"
                  >
                    {{ car.selectedPortion.title }}
                  </v-list-item-subtitle>
                </v-list-item-content>

                <v-list-item-action
                  class="my-0 d-flex flex-column align-center"
                >
                  <div class="tercero--text font-weight-bold">
                    ${{ (car.totalProducto || car.price).toFixed(2) }}
                  </div>
                  <div class="d-flex align-center mt-1">
                    <v-btn
                      x-small
                      icon
                      color="tercero"
                      class="mx-1"
                      @click="restar(i)"
                    >
                      <v-icon small>mdi-minus</v-icon>
                    </v-btn>
                    <span class="mx-2">{{ car.cantidad }}</span>
                    <v-btn
                      x-small
                      icon
                      color="tercero"
                      class="mx-1"
                      @click="sumar(i)"
                    >
                      <v-icon small>mdi-plus</v-icon>
                    </v-btn>
                  </div>
                </v-list-item-action>
              </v-list-item>
            </v-list>

            <v-divider class="mb-3"></v-divider>

            <!-- Sección de resumen y totales -->
            <v-card-text v-show="carrito.length > 0" class="pb-0">
              <div class="d-flex justify-space-between py-2">
                <div class="subtitle-2 font-weight-medium">SUBTOTAL</div>
                <div class="grey--text">${{ subtotal.toFixed(2) }}</div>
              </div>

              <!-- <div class="d-flex justify-space-between py-2">
                <div class="subtitle-2 font-weight-medium">PROMOCODE</div>
                <div class="d-flex align-center">
                  <v-chip-group>
                    <v-chip x-small outlined color="tercero">
                      <v-icon left x-small>mdi-tag</v-icon>
                      bato
                    </v-chip>
                  </v-chip-group>
                </div>
              </div>

              <div class="d-flex justify-space-between py-2">
                <div class="subtitle-2 font-weight-medium">DESCUENTO</div>
                <div class="error--text">-${{ discountAmount.toFixed(2) }}</div>
              </div> -->

              <div class="d-flex justify-space-between py-2">
                <div class="subtitle-2 font-weight-medium">DELIVERY</div>
                <div v-if="deliveryCost === 0" class="success--text">
                  GRATIS
                </div>
                <div v-else class="grey--text">
                  ${{ deliveryCost.toFixed(2) }}
                </div>
              </div>

              <v-divider class="my-3"></v-divider>

              <div class="d-flex justify-space-between py-2">
                <div class="subtitle-1 font-weight-bold">TOTAL</div>
                <div class="subtitle-1 tercero--text font-weight-bold">
                  ${{ totalWithDelivery.toFixed(2) }}
                </div>
              </div>
            </v-card-text>

            <v-card-actions class="px-4 pb-4 pt-0">
              <v-btn
                block
                color="tercero"
                class="px-6 py-5 white--text"
                elevation="2"
                :disabled="carrito.length === 0"
                @click="seeForm()"
              >
                <v-icon left>mdi-cart-arrow-right</v-icon>
                Proceder al pago
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-container>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
import FormOrder from '@/components/tienda/carrito/FormOrder'
export default {
  components: {
    FormOrder,
  },
  data() {
    return {
      deliveryCost: 36,
      discount: 0.1, // 10% de descuento
    }
  },
  computed: {
    carrito() {
      return this.$store.state.carrito.items
    },
    itemCount() {
      return this.carrito.length
    },
    subtotal() {
      let total = 0
      this.carrito.forEach((item) => {
        total = total + item.totalProducto
      })
      return total
    },
    // discountAmount() {
    //   return this.subtotal * this.discount
    // },
    // total() {
    //   return this.subtotal + this.deliveryCost
    // },
    totalWithDelivery() {
      return this.subtotal + this.deliveryCost
    },
    dialogo() {
      return this.$store.state.carrito.dialogo
    },
    verForm() {
      return this.$store.state.carrito.verForm
    },
    verCarro() {
      return this.$store.state.carrito.verCarro
    },
  },
  methods: {
    sumar(i) {
      this.$store.dispatch('carrito/setCart', i)
    },
    restar(i) {
      this.$store.dispatch('carrito/delCart', i)
    },
    seeForm() {
      if (this.carrito.length >= 1) {
        this.$store.commit('carrito/verForm')
        this.$store.commit('carrito/setTotal', this.totalWithDelivery)
      } else {
        alert('Agrega algo al carrito')
      }
    },
    seeCar() {
      this.$store.commit('carrito/verCarro')
      this.$store.commit('carrito/setDialog', true)
    },
    close() {
      this.$store.commit('carrito/setDialog', false)
    },
  },
}
</script>

<style scoped>
::-webkit-scrollbar {
  width: 8px;
}
/* Track */
::-webkit-scrollbar-track {
  background: #0e0e0e;
  border-radius: 4px;
}
/* Handle */
::-webkit-scrollbar-thumb {
  background: #555;
  border-radius: 4px;
}
/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
  background: #777;
}
</style>
