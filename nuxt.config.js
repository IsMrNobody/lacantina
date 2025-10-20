// import colors from 'vuetify/es5/util/colors'

export default {
  // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
  ssr: true,
  target: 'static',

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    titleTemplate: '%s - La Cantina',
    title: 'La Cantina',
    htmlAttrs: {
      lang: 'es'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'La Cantina - Restaurante y bar con deliciosa comida y bebidas. Servicio a domicilio y recogida en local. Visítanos para una experiencia gastronómica única.' },
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'og:title', content: 'La Cantina - Restaurante y Bar' },
      { name: 'og:description', content: 'Disfruta de nuestra selección de platos y bebidas. Servicio a domicilio disponible.' },
      { name: 'og:type', content: 'website' },
      { name: 'og:locale', content: 'es_ES' },
      { name: 'keywords', content: 'restaurante, bar, comida, bebidas, delivery, La Cantina, servicio a domicilio, gastronomía' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
    ]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
  ],

  loading: { color: 'accent' },

  manifest: {
    name: 'La Cantina',
    short_name: 'LaCantina',
    background_color: 'secondary',
    theme_color: 'tercero',
    display: "fullscreen",
    icons: [
      {
        "src": "/logoS-512x512.png",
        "type": "image/png",
        "sizes": "512x512"
      },
      {
        "src": "/logoS-192x192.png",
        "type": "image/png",
        "sizes": "192x192"
      }
    ],
  },

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/eslint
    '@nuxtjs/eslint-module',
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify',
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    '@nuxtjs/pwa',
  ],
  env: {
    SWEET_API_URL: process.env.SWEET_API_URL,
    USER_ID: process.env.USER_ID
  },  

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {},

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  vuetify: {
    customVariables: ['~/assets/variables.scss'],
    theme: {
      dark: true,
      themes: {
        dark: {
          primary: '#0E1011',
          secondary: '#283618',  // Pakistan green (verde oscuro)
          tercero: '#BC6C25',    // Tiger's Eye (naranja/marrón)
          accent: '#606C38',     // Dark moss green (verde musgo)
          background: '#121212', // Fondo oscuro para mantener el tema dark
          cornsilk: '#FEFAE0',   // Cornsilk (crema claro)
          earth: '#DDA15E',      // Earth yellow (amarillo tierra)
          info: '#FEFAE0',       // Usamos Cornsilk para info
          warning: '#DDA15E',    // Usamos Earth yellow para warning
          error: '#BC6C25',      // Usamos Tiger's Eye para error
          success: '#606C38'     // Usamos Dark moss green para success
        }
      }
    }
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
  }
}
