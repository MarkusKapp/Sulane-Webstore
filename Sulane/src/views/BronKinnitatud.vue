<script setup>
import SirviTeenuseidButton from '@/components/SirviTeenuseidButton.vue';
</script>
<template>
<div class="Main">
    <div class="Page">
        <h2 class="title2">Teie broneering on saadetud!</h2>
        <h2 class="title2">Teenusepakkuja vastab teile E-maili peal 24h jooksul.</h2>
        <h2 class="title2">Aitäh!</h2>
        <div class="Nupud">

    </div>
    </div>

</div>
</template>

<style scoped>
h2 {
    margin: 0;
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