<template>
  <div class="factura-container">
    <v-card
      class="mx-auto mt-8 factura-card"
      max-width="500"
      elevation="10"
      :class="{ 'animate-in': animateIn }"
    >
      <!-- Cabecera de la factura con animación -->
      <v-card-title class="factura-header text-center py-4">
        <v-row>
          <v-col cols="12">
            <h1 class="white--text">FACTURA</h1>
            <div class="white--text subtitle-1">La Cantina</div>
          </v-col>
        </v-row>
      </v-card-title>

      <!-- Información del cliente -->
      <v-card-text class="client-info pa-4">
        <v-row>
          <v-col cols="7">
            <div class="cliente-title">CLIENTE</div>
            <div class="text-h5 font-weight-bold tercero--text">
              {{ order.nameUser }}
            </div>
            <div class="text-caption grey--text text--darken-1">
              <v-icon small class="mr-1">mdi-email</v-icon
              >{{ order.userEmail || 'No disponible' }}
            </div>
            <div class="text-caption grey--text text--darken-1">
              <v-icon small class="mr-1">mdi-phone</v-icon
              >{{ order.phone || 'No disponible' }}
            </div>
          </v-col>
          <v-col cols="5" class="text-right">
            <div class="info-title">FECHA</div>
            <div class="text-subtitle-2 font-weight-medium">
              <v-icon small class="mr-1">mdi-calendar</v-icon
              >{{ formatDateOnly(order.createdAt) }}
            </div>
            <div class="text-subtitle-2 font-weight-medium mt-1">
              <v-icon small class="mr-1">mdi-clock-outline</v-icon
              >{{ formatTimeOnly(order.createdAt) }}
            </div>
            <div class="info-title mt-2">ORDEN #</div>
            <div class="text-subtitle-2 font-weight-medium">
              {{ order._id ? order._id.substr(-6) : '' }}
            </div>
          </v-col>
        </v-row>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Resumen del estado y pago -->
      <v-card-text class="pa-4">
        <v-row>
          <v-col>
            <v-chip
              :color="order.status === 'Entregado' ? 'green' : 'orange'"
              text-color="white"
              small
              class="px-2"
            >
              <v-icon left size="small">{{
                order.status === 'Entregado' ? 'mdi-check' : 'mdi-clock-outline'
              }}</v-icon>
              {{ order.status }}
            </v-chip>
          </v-col>
          <v-col class="text-right">
            <v-chip
              :color="order.paid ? 'green' : 'blue-grey'"
              text-color="white"
              small
              class="px-2"
            >
              <v-icon left size="small">{{
                order.paid ? 'mdi-check' : 'mdi-cash'
              }}</v-icon>
              {{ order.paymentMethod }}
            </v-chip>
          </v-col>
        </v-row>
      </v-card-text>

      <!-- Información de pago según el método -->
      <v-card-text
        v-if="order.paymentMethod === 'Pago Movil'"
        class="payment-info pa-3"
      >
        <v-alert
          dense
          border="left"
          colored-border
          type="info"
          elevation="1"
          class="my-2"
        >
          <div class="font-weight-bold">Datos para Pago Móvil:</div>
          <div>
            <v-icon x-small class="mr-1">mdi-bank</v-icon>
            {{ payment.bankName }} {{ payment.bankNumber }}
          </div>
          <div>
            <v-icon x-small class="mr-1">mdi-phone</v-icon>
            {{ payment.phone }}
          </div>
          <div>
            <v-icon x-small class="mr-1">mdi-card-account-details</v-icon>
            {{ payment.cedula }}
          </div>
        </v-alert>
      </v-card-text>

      <v-card-text
        v-if="order.paymentMethod === 'Zelle'"
        class="payment-info pa-3"
      >
        <v-alert
          dense
          border="left"
          colored-border
          type="info"
          elevation="1"
          class="my-2"
        >
          <div class="font-weight-bold">Datos para Zelle:</div>
          <div>
            <v-icon x-small class="mr-1">mdi-email</v-icon>Email:
            {{ payment.email }}
          </div>
        </v-alert>
      </v-card-text>

      <!-- Campo de referencia para pagos -->
      <v-card-text v-if="order.paymentMethod !== 'Cash'" class="pa-3">
        <v-slide-y-transition>
          <div v-if="order.numberRef">
            <v-alert
              dense
              border="left"
              colored-border
              color="success"
              type="success"
              elevation="1"
              class="my-2"
            >
              <div class="font-weight-medium">
                Referencia de pago:
                <span class="font-weight-bold">{{ order.numberRef }}</span>
              </div>
            </v-alert>
          </div>
          <v-row v-else>
            <v-col>
              <v-text-field
                v-model="ref"
                :disabled="order.paid"
                label="Número de Referencia"
                outlined
                dense
                prepend-inner-icon="mdi-pound"
                hint="Ingresa el número de referencia de tu pago"
              ></v-text-field>
            </v-col>
            <v-col cols="auto" class="pl-0">
              <v-btn
                color="primary"
                :disabled="order.paid"
                class="mt-1"
                :loading="isChecking"
                @click="checkOrder"
              >
                <v-icon left>mdi-check-bold</v-icon>
                Confirmar
              </v-btn>
            </v-col>
          </v-row>
        </v-slide-y-transition>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Lista de productos -->
      <v-card-text class="pa-0">
        <v-list class="product-list pa-0">
          <v-subheader class="font-weight-bold tercero--text">
            <v-icon left color="secondary">mdi-cart</v-icon>
            PRODUCTOS
          </v-subheader>

          <v-slide-y-transition group>
            <v-list-item
              v-for="(item, i) in order.products"
              :key="i"
              class="product-item"
            >
              <v-list-item-content>
                <v-list-item-title class="font-weight-medium">
                  {{ item.name }}
                  <v-chip x-small class="ml-2" outlined
                    >x{{ item.cantidad }}</v-chip
                  >
                </v-list-item-title>
                <v-list-item-subtitle
                  v-if="item.selectedPortion && item.selectedPortion.title"
                >
                  {{ item.selectedPortion.title }}
                </v-list-item-subtitle>
              </v-list-item-content>
              <v-list-item-action>
                <div class="price-tag">$ {{ item.price }}</div>
              </v-list-item-action>
            </v-list-item>
          </v-slide-y-transition>

          <v-divider></v-divider>

          <!-- Total -->
          <v-list-item class="total-item">
            <v-list-item-content>
              <v-list-item-title class="font-weight-bold"
                >TOTAL</v-list-item-title
              >
            </v-list-item-content>
            <v-list-item-action>
              <div class="text-h5 primary--text font-weight-bold">
                {{ order.total }} $
              </div>
            </v-list-item-action>
          </v-list-item>
        </v-list>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Acciones -->
      <v-card-actions class="accent darken-2 py-3">
        <v-btn
          color="success"
          class="mx-auto"
          elevation="2"
          x-large
          @click="contactar"
        >
          <v-icon left>mdi-whatsapp</v-icon>
          Contactar
        </v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      labels: ['WAIT', 'GO', 'FINISH'],
      ref: '',
      animateIn: false,
      isChecking: false,
    }
  },
  computed: {
    order() {
      return this.$store.state.order.factura
    },
    phone() {
      return this.$store.state.merchant.phone
    },
    payment() {
      // const select = this.$store.state.order.factura.paymentMethodId
      // const select = this.$store.state.carrito.selectedPayment
      const pay = this.$store.state.merchant.payment
      console.log(pay[0])
      return pay[0]
    },
  },
  async created() {
    this.$store.dispatch('order/getOrderById', this.$route.params.id)
    this.$store.dispatch('setMerchant')
    this.ref = await this.order.numberRef

    // Activar animación después de un breve retraso
    setTimeout(() => {
      this.animateIn = true
    }, 300)
  },
  methods: {
    formatDateOnly(dateString) {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleDateString('es', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    },
    formatTimeOnly(dateString) {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleTimeString('es', {
        hour: '2-digit',
        minute: '2-digit',
      })
    },
    checkOrder() {
      const ref = this.ref
      if (ref) {
        this.isChecking = true
        this.$store.dispatch('order/checkOrder', ref).finally(() => {
          setTimeout(() => {
            this.isChecking = false
          }, 1000)
        })
      } else {
        alert('Ingresa el número de referencia')
      }
    },
    contactar() {
      const phone = this.phone
      const data = {
        text: `Hola soy ${this.order.nameUser}, y mi pedido es: ${
          this.order._id ? this.order._id.substr(18) : ''
        }`,
      }
      window.open(`https://wa.me/${phone}?text=${data.text}`)
    },
  },
}
</script>

<style scoped>
.factura-container {
  padding: 16px;
}

.factura-card {
  overflow: hidden;
  transition: all 0.5s ease;
  transform: translateY(30px);
  opacity: 0;
  border-radius: 12px;
}

.animate-in {
  transform: translateY(0);
  opacity: 1;
}

.factura-header {
  background: linear-gradient(135deg, #1976d2, #0d47a1);
  border-bottom: 3px solid #0d47a1;
}

.client-info {
  background-color: hsl(160, 8%, 7%);
}

.cliente-title,
.info-title {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #757575;
  margin-bottom: 4px;
}

.payment-info {
  background-color: #103018;
}

.product-list {
  background-color: rgb(14, 15, 15) !important;
}

.product-item {
  transition: background-color 0.2s ease;
}

.product-item:hover {
  background-color: #d8961b;
}

.price-tag {
  font-weight: 500;
  color: #2196f3;
}

.total-item {
  background-color: #0a4e27;
}
</style>
