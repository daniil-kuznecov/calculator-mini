<template>
  <div class="main-container">
    <CalcWindow />
    <ButtonsPanel />
  </div>
</template>

<script setup>

import ButtonsPanel from './components/ButtonsPanel.vue'
import CalcWindow from './components/CalcWindow.vue'

</script>

<style>

  .main-container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

</style>