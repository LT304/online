<template>
  <div id="app">
    <!-- 加上:key，强制路由切换时刷新页面，解决空白 -->
    <router-view :key="$route.fullPath" />
  </div>
</template>