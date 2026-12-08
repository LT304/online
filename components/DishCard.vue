<template>
  <div class="dish-card">
    <p>{{ dish.name }}</p>
    <p>¥{{ dish.price }}</p>
    <button @click="$emit('addCart', dish)">加入购物车</button>
  </div>
</template>

<script setup>
defineProps(['dish'])
defineEmits(['addCart'])
</script>

<style scoped>
.dish-card {
  border: 1px solid #eee;
  padding: 10px;
  margin: 8px;
  width: 180px;
}
</style>