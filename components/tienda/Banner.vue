<template>
  <div class="banner-container">
    <v-img
      width="100vw"
      height="250"
      :src="merchant.banner"
      gradient="to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.7)"
      class="banner-image"
    >
      <div class="banner-content">
        <v-container>
          <!-- Logo y encabezado -->
          <v-row justify="center" align="center">
            <v-col cols="12" class="text-center">
              <v-img
                max-width="80"
                class="mx-auto banner-logo"
                :src="merchant.logo"
                contain
                transition="scale-transition"
              ></v-img>

              <h3 class="slogan mt-2">{{ merchant.slogan }}</h3>

              <!-- Información del comercio -->
              <div class="merchant-info mt-3">
                <v-chip
                  class="ma-1"
                  color="rgba(0,0,0,0.5)"
                  text-color="white"
                  small
                  outlined
                >
                  <v-icon left small>mdi-map-marker</v-icon>
                  {{ merchant.address }}
                </v-chip>

                <v-chip
                  v-if="merchant.schedule"
                  class="ma-1"
                  color="rgba(0,0,0,0.5)"
                  text-color="white"
                  small
                  outlined
                >
                  <v-icon left small>mdi-clock-outline</v-icon>
                  {{ merchant.schedule || 'Lunes a Domingo de 10am a 10pm' }}
                </v-chip>

                <v-chip
                  v-if="merchant.delivery"
                  class="ma-1"
                  color="rgba(0,0,0,0.5)"
                  text-color="white"
                  small
                  outlined
                >
                  <v-icon left small>mdi-bike</v-icon>
                  {{ merchant.delivery || 'Delivery disponible' }}
                </v-chip>
              </div>

              <!-- Botones de acción -->
              <div class="action-buttons mt-3">
                <v-btn
                  color="tercero"
                  class="ma-1 white--text"
                  rounded
                  small
                  elevation="3"
                >
                  <v-icon left>mdi-phone</v-icon>
                  Contactar
                </v-btn>

                <v-btn
                  color="secundario"
                  class="ma-1 white--text"
                  rounded
                  small
                  elevation="3"
                >
                  <v-icon left>mdi-information-outline</v-icon>
                  Más info
                </v-btn>
              </div>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </v-img>
  </div>
</template>

<script>
export default {
  props: {
    merchant: {
      type: Object,
      default: () => ({
        name: '',
        slogan: '',
        address: '',
        banner: '',
        logo: '',
        schedule: '',
        delivery: '',
      }),
    },
  },
}
</script>

<style scoped>
.banner-container {
  position: relative;
  overflow: hidden;
}

.banner-image {
  transition: transform 0.5s ease;
}

.banner-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.banner-logo {
  filter: drop-shadow(0px 2px 5px rgba(0, 0, 0, 0.5));
  transition: transform 0.3s ease;
}

.banner-logo:hover {
  transform: scale(1.05);
}

.slogan {
  color: white;
  font-weight: 400;
  font-size: 1.2rem;
  margin-top: 8px;
  text-shadow: 0px 2px 4px rgba(0, 0, 0, 0.6);
}

.merchant-info {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 8px;
}

.action-buttons {
  margin-top: 16px;
}

/* Media queries para responsividad */
@media (max-width: 600px) {
  .banner-image {
    height: 250px !important;
  }

  .slogan {
    font-size: 1rem;
  }

  .merchant-info {
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
}
</style>
