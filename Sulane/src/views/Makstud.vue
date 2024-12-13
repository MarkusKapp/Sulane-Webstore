<script setup>
</script>
<template>
<div class="Main">
    <div class="Page">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Payment Details</h2>
      <form className="space-y-4">
        <div className="form-group">
          <label htmlFor="card-number" className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
          <input type="text" id="card-number" className="payment-input" placeholder="1234 5678 9012 3456" />
        </div>
        <div className="flex space-x-4">
          <div className="form-group flex-1">
            <label htmlFor="expiry" className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
            <input type="text" id="expiry" className="payment-input" placeholder="MM / YY" />
          </div>
          <div className="form-group flex-1">
            <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
            <input type="text" id="cvv" className="payment-input" placeholder="123" />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
          <input type="text" id="name" className="payment-input" placeholder="John Doe" />
        </div>
        <router-link :to="{ name: 'MakseKinnitus' }" className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300 ease-in-out">
          Pay Now
        </router-link>
      </form>
    </div>

    </div>

</div>
</template>

<style scoped>
@keyframes input-highlight {
  0% {
    border-color: #e5e7eb;
  }
  50% {
    border-color: #3b82f6;
  }
  100% {
    border-color: #e5e7eb;
  }
}
.payment-input::placeholder {
    color: #f0f0f0;
}
.payment-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  font-size: 1rem;
  transition: border-color 0.2s ease-in-out;
  background-color: hsl(203, 80%, 8%);
}

.payment-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.payment-input:hover {
  animation: input-highlight 1s ease-in-out;
}

.form-group {
  position: relative;
  margin-bottom: 0.75rem;
}

.form-group label {
  position: absolute;
  top: -0.5rem;
  left: 0.5rem;
  background-color: hsl(203, 80%, 8%);
  padding: 0 0.25rem;
  font-size: 0.75rem;
  color: #ffffff;
  transition: all 0.2s ease-in-out;
}

.payment-input:focus + label,
.payment-input:not(:placeholder-shown) + label {
  top: -1.25rem;
  left: 0;
  font-size: 0.875rem;
  color: #3b82f6;
}

h2 {
    margin: 0;
    margin-bottom: 1rem;
}
.Nupud {
  flex-flow: row-reverse;
  display: flex;
  justify-content: flex-start;
  align-items: flex-end;
}
.Page {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 0px 0px 42px 42px;
    background: hsl(203, 80%, 8%);
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
    width: 75%;
    min-height: 40vh;
    flex-shrink: 0;
}
.Main {
  display: flex;
  justify-content: center;
  flex-direction: row;
  align-items: center;
  
}
.title2 {
    text-align: center;
    
}
</style>