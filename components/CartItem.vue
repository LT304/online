<template>
  <div class="cart-item">
    <span>{{ item.name }} ¥{{ item.price }}</span>
    <button @click="$emit('changeNum', item, -1)">-</button>
    <span>{{ item.count }}</span>
    <button @click="$emit('changeNum', item, 1)">+</button>
  </div>
</template>

<script setup>
defineProps(['item'])
defineEmits(['changeNum'])
</script>