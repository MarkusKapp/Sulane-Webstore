<template>
    <dropdown class="my-dropdown-toggle" :options="products" :selected="object" @updateOption="methodToRunOnSelect"
       :closeOnOutsideClick="true">
    </dropdown>
</template>
<script>
import dropdown from 'vue-dropdowns';
import { useCart } from '@/components/useCart';

export default {
        data() {  
          return {
            products: [ 
                { id: 1, name: 'Option 1', price: 10 },
                { id: 2, name: 'Option 2', price: 10 },
                { id: 3, name: 'Option 3', price: 10 }
            ],
            object: {
              name: 'Placeholder select',
            },
            showPopup: false,
          }
        },
        components: {
            'dropdown': dropdown,
        },

        methods: {
          addToCart(product) {
            const currentCart = JSON.parse(sessionStorage.getItem('cart') || '[]');
            currentCart.push(product);
            sessionStorage.setItem('cart', JSON.stringify(currentCart));
            window.dispatchEvent(new Event('cart-updated'));
            this.showPopup = true;

            // Hide the popup after a short delay
            setTimeout(() => {
                this.showPopup = false;
            }, 1000);
          },
          methodToRunOnSelect(product) {
            const { id, name, price } = product;
            this.object = { id, name, price };
            this.$emit('updateOption', product);
          },
          handleOptionUpdate(product) {
            const { id, name, price } = product;
            this.selectedObject = product;
          },
  },
  setup() {
    const { cart, removeFromCart, getTotal } = useCart();
    return { cart, removeFromCart, getTotal };
  },
      }
</script>

<style scoped>
.my-dropdown-toggle {
  border-radius: 5px;
  background: #F0F0F0;
  font-family: "Maven Pro";
  width: 20rem;
}
</style>
