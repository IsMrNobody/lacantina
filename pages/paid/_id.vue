<template>
  <div>
    <OrderForm />
  </div>
</template>

<script>
import OrderForm from '@/components/paid/OrderForm'
export default {
  components: {
    OrderForm,
  },
  layout: 'paid',
  computed: {
    param() {
      return this.$route.params.id
    },
  },
}
</script>

<style></style>
