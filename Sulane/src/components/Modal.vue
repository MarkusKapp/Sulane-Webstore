<script>
import GreenButton from './GreenButton.vue';
import BlueButton from './BlueButton.vue';
  export default {
    components: {
      GreenButton,
      BlueButton,
    },
    name: 'Modal',
    methods: {
      close() {
        this.$emit('close');
      },
    },
    data () {
      return {
        showPopup: false,
      }
    }
  };
</script>

<template>
    <div class="modal-backdrop">
      <div class="modal">
        <header class="modal-header">
          <slot name="header">
            This is the default title!
          </slot>
          <button
            type="button"
            class="btn-close"
            @click="close"
          >
            x
          </button>
        </header>
  
        <section class="modal-body">
          <slot name="body">
            This is the default body!
          </slot>
         </section>
  
        <footer class="modal-footer">
          <slot name="footer">
            This is the default footer!
          </slot>
          <BlueButton label="Ostukorvi" to="/ostukorv" />
        </footer>
      </div>
    </div>
  </template>
  
  <style scoped>
  .modal-backdrop {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: rgba(0, 0, 0, 0.4);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .modal {
    background: #041824;
    box-shadow: 2px 2px 20px 1px;
    max-height: 40rem;
    overflow-x: auto;
    overflow-y: scroll;
    display: flex;
    flex-direction: column;
  }

  .modal-header,
  .modal-footer {
    padding: 15px;
    display: flex;
    flex-direction: column;
  }

  .modal-header {
    position: relative;
    border-bottom: 1px solid #0b334d;
    font-family: "Maven Pro" sans-serif;
    color: #62D095;
    justify-content: space-between;
  }

  .modal-footer {
    border-top: 1px solid #0b334d;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
  }

  .button-container {
    display: flex;
    gap: 10px;
    width: 100%;
  }

  .modal-body {
    position: relative;
    padding: 20px 10px;
    display: flex;
  }

  @media (max-width: 1000px) {
    .modal-body {
      flex-direction: column;
    }
  }

  .btn-close {
    position: absolute;
    top: 0;
    right: 0;
    border: none;
    font-size: 30px;
    padding: 10px;
    cursor: pointer;
    font-weight: bold;
    color: #4AAE9B;
    background: transparent;
  }

  .btn-green {
    min-width: 15rem;
    background-color: rgb(121, 20, 18);
    color: white;
    border: none;
    padding: 15px 25px;
    border-radius: 10px;
    font-size: 16px;
    cursor: pointer;
    text-decoration: none;
    font-family: "Maven Pro" sans-serif;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
    flex-grow: 1;
  }

  .blue-button {
    width: 100% !important;
    display: flex !important;
  }

  .blue-button button {
    width: 100% !important;
    flex-grow: 1 !important;
    background-color: #095E86;
  }
</style>