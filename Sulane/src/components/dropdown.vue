<template>
    <dropdown class="my-dropdown-toggle"
            :options="products" 
            :selected="object" 
            v-on:updateOption="methodToRunOnSelect" 
            :placeholder="'Select an Item'"
            :closeOnOutsideClick="true">
    </dropdown>
</template>
<script>
import dropdown from 'vue-dropdowns';

export default {
        data() {  
          return {
            products: [ 
                { id: 1, name: 'Option 1', price: 10 },
                { id: 2, name: 'Option 2', price: 10 },
                { id: 3, name: 'Option 3', price: 10 }
            ],
            object: {
              name: 'yippee',
            }
          }
        },
        components: {
            'dropdown': dropdown,
        },

        methods: {
          methodToRunOnSelect(payload) {
            this.object = payload;
          }
        }
      }
</script>

<style scoped>
.my-dropdown-toggle {
  border-radius: 5px;
  background: #F0F0F0;
  font-family: "Maven Pro";
  width: 15rem;
  ::v-deep .dropdown-toggle {
    color: tomato;
    font-size: 1rem;
    font-weight: 800;

  }

  ::v-deep .dropdown-toggle-placeholder {
    color: #c4c4c4;
  }
}
</style>
