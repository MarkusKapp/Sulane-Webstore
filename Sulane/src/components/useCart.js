import { ref, onMounted } from 'vue'

export function useCart() {
  const cart = ref([])
  
  // Load cart from SessionStorage on component mount
  onMounted(() => {
    const savedCart = sessionStorage.getItem('cart')
    if (savedCart) {
      cart.value = JSON.parse(savedCart)
      window.dispatchEvent(new Event('cart-updated'))
    }
  })

  // Add item to cart
  const addToCart = (product) => {
    cart.value.push(product)
    // Save to SessionStorage
    sessionStorage.setItem('cart', JSON.stringify(cart.value))
    window.dispatchEvent(new Event('cart-updated'))
    console.log(`Added ${product.name} to cart`)
  }

  // Remove item from cart
  const removeFromCart = (index) => {
    cart.value.splice(index, 1)
    // Save to SessionStorage
    sessionStorage.setItem('cart', JSON.stringify(cart.value))
    window.dispatchEvent(new Event('cart-updated'))
    console.log(`Removed item at index ${index} from cart`)
  }

  // Calculate total
  const getTotal = () => {
    return cart.value.reduce((sum, item) => sum + item.price, 0)
  }

  return {
    cart,
    addToCart,
    removeFromCart,
    getTotal
  }
}