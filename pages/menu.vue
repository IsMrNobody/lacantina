<template>
  <div>
    <SweetStore />
  </div>
</template>

<script>
import SweetStore from '@/components/tienda/SweetStore'
export default {
  components: {
    SweetStore,
  },
  layout: 'store',
  head() {
    return {
      title: 'Menú - La Cantina',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Explora nuestro menú completo en La Cantina. Gran variedad de platos, bebidas y especialidades de la casa. Ordena online para entrega a domicilio o recogida en local.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'menú La Cantina, carta restaurante, comida a domicilio, platos especiales, bebidas, postres',
        },
      ],
    }
  },
  created() {
    this.$store.dispatch('setMerchant')
    this.$store.dispatch('products/setProducts')
  },
}
</script>

<style></style>
