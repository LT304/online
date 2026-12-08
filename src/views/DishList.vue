<template>
  <div class="page">
    <h1>菜品页</h1>
    <p>内容</p>
    <button @click="router.push('/cart')">去购物车</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>