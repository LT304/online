<template>
  <div class="home-page">
    <template v-if="currentView === 'home'">
      <section class="hero-card">
        <div class="hero-content">
          <p class="eyebrow">餐厅精选</p>
          <h1>4 大主题餐厅，随心点餐</h1>
          <p class="hero-description">川味小馆、奶茶工坊、汉堡之家、日式食堂。每家餐厅均配精选菜单、热菜、甜品与饮品，体验温暖现代的点餐流程。</p>
          <el-button type="primary" class="enter-button" @click="goToRestaurant(restaurants[0].id)">立即查看</el-button>
          <div class="hero-tags">
            <span>4 个餐厅</span>
            <span>24 道招牌菜</span>
            <span>100% 好评体验</span>
          </div>
        </div>

        <div class="hero-preview">
          <div class="preview-pill">热门推荐</div>
          <div class="preview-list">
            <div class="preview-item" v-for="restaurant in restaurants" :key="restaurant.id">
              <img :src="restaurant.image" :alt="restaurant.name" />
              <div>
                <strong>{{ restaurant.name }}</strong>
                <p>{{ restaurant.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="restaurant-grid">
        <div class="restaurant-card" v-for="restaurant in restaurants" :key="restaurant.id">
          <img class="restaurant-image" :src="restaurant.image" :alt="restaurant.name" />
          <div class="restaurant-body">
            <div class="restaurant-title-row">
              <div>
                <h2>{{ restaurant.name }}</h2>
                <p>{{ restaurant.description }}</p>
              </div>
              <span class="restaurant-rating">★ {{ restaurant.rating }}</span>
            </div>
            <div class="restaurant-tags">
              <span v-for="tag in restaurant.tags" :key="tag">{{ tag }}</span>
            </div>
            <el-button type="primary" class="restaurant-button" @click="goToRestaurant(restaurant.id)">进入点餐</el-button>
          </div>
        </div>
      </section>
    </template>

    <template v-else-if="currentView === 'restaurant'">
      <section class="restaurant-detail">
        <button class="back-button" @click="returnHome">← 返回首页</button>
        <div class="detail-header">
          <div>
            <p class="eyebrow">餐厅菜单</p>
            <h1>{{ currentRestaurant.name }}</h1>
            <p class="hero-description">{{ currentRestaurant.description }}</p>
          </div>
          <div class="detail-tags">
            <span v-for="tag in currentRestaurant.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>

        <div class="restaurant-detail-body">
          <div class="menu-panel">
            <h2>精选菜品</h2>
            <div class="menu-list">
              <div class="dish-card" v-for="dish in currentRestaurant.menu" :key="dish.id">
                <img :src="dish.image" :alt="dish.name" />
                <div class="dish-info">
                  <div>
                    <strong>{{ dish.name }}</strong>
                    <p>{{ dish.description }}</p>
                  </div>
                  <div class="dish-meta">
                    <span class="price">¥{{ dish.price.toFixed(2) }}</span>
                    <el-button size="small" type="primary" @click="addToCart(dish)">加入购物车</el-button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside class="cart-panel">
            <div class="cart-header">
              <div>
                <h2>购物车</h2>
                <p>已加入 {{ cartItemCount }} 件商品</p>
              </div>
              <span class="cart-badge">¥{{ cartTotal.toFixed(2) }}</span>
            </div>

            <div v-if="cart.length" class="cart-items">
              <div class="cart-item" v-for="item in cart" :key="item.dish.id">
                <img class="cart-item-image" :src="item.dish.image" :alt="item.dish.name" />
                <div class="cart-item-details">
                  <strong>{{ item.dish.name }}</strong>
                  <p>数量 {{ item.quantity }} × ¥{{ item.dish.price.toFixed(2) }}</p>
                </div>
                <div class="item-actions">
                  <span>¥{{ (item.quantity * item.dish.price).toFixed(2) }}</span>
                  <div class="cart-buttons">
                    <button class="small-btn" @click="changeQuantity(item.dish, item.quantity - 1)">-</button>
                    <button class="small-btn" @click="changeQuantity(item.dish, item.quantity + 1)">+</button>
                  </div>
                </div>
              </div>

              <div class="cart-total">
                <span>总计</span>
                <strong>¥{{ cartTotal.toFixed(2) }}</strong>
              </div>

              <div class="cart-actions">
                <el-button plain @click="clearCart">清空购物车</el-button>
                <el-button type="primary" :disabled="cartTotal === 0" @click="currentView = 'checkout'">去支付</el-button>
              </div>
            </div>

            <div v-else class="empty-cart">
              <p>购物车还是空的，快去添加几道美味菜品吧。</p>
            </div>
          </aside>
        </div>
      </section>
    </template>

    <template v-else-if="currentView === 'checkout'">
      <section class="checkout-page">
        <button class="back-button" @click="currentView = 'restaurant'">← 返回菜单</button>
        <div class="checkout-card">
          <div class="checkout-header">
            <p class="eyebrow">支付方式</p>
            <h1>选择你的付款方式</h1>
            <p class="hero-description">支持微信支付、支付宝和其他支付方式，立即完成订单。</p>
          </div>

          <div class="payment-options">
            <button class="payment-button wechat" @click="completePayment('微信支付')">微信支付</button>
            <button class="payment-button alipay" @click="completePayment('支付宝支付')">支付宝支付</button>
            <button class="payment-button other" @click="completePayment('其他支付')">其他支付</button>
          </div>

          <div class="payment-summary">
            <div>
              <span>餐厅</span>
              <strong>{{ currentRestaurant.name }}</strong>
            </div>
            <div>
              <span>订单总额</span>
              <strong>¥{{ cartTotal.toFixed(2) }}</strong>
            </div>
          </div>

          <el-button type="primary" class="complete-button" @click="completePayment('确认支付')">确认支付</el-button>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const currentView = ref('home')
const currentRestaurantId = ref(1)
const cart = ref([])

const restaurants = [
  {
    id: 1,
    name: '川味小馆',
    rating: 4.9,
    description: '麻辣鲜香，地道川菜经典。',
    tags: ['川菜', '麻辣', '家庭口味'],
    image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1200&q=80',
    menu: [
      {
        id: 101,
        name: '夫妻肺片',
        description: '香辣牛肉搭配爽脆牛肚，麻而不烈。',
        price: 38.0,
        image: 'https://images.unsplash.com/photo-1604908177529-f1f7831ba4cb?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 102,
        name: '麻婆豆腐',
        description: '豆腐嫩滑，红油香辣，鲜香下饭。',
        price: 26.0,
        image: 'https://images.unsplash.com/photo-1603565810722-44f8c2db8c9f?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 103,
        name: '水煮鱼片',
        description: '鲜嫩鱼片浸泡在辣汤中，香气扑鼻。',
        price: 58.0,
        image: 'https://images.unsplash.com/photo-1601050695510-2ab2b9185291?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 104,
        name: '红油抄手',
        description: '手工抄手，辣油与花生碎完美融合。',
        price: 22.0,
        image: 'https://images.unsplash.com/photo-1543779509-9a2d6409d35f?auto=format&fit=crop&w=900&q=80'
      }
    ]
  },
  {
    id: 2,
    name: '奶茶工坊',
    rating: 4.8,
    description: '手作奶茶、软欧包与甜品轻食。',
    tags: ['奶茶', '甜品', '轻食'],
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80',
    menu: [
      {
        id: 201,
        name: '经典珍珠奶茶',
        description: 'Q 弹珍珠配醇香奶茶，回味无穷。',
        price: 24.0,
        image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 202,
        name: '草莓芒果奶盖',
        description: '酸甜果泥与咸奶盖，共同唤醒味蕾。',
        price: 28.0,
        image: 'https://images.unsplash.com/photo-1563805042-7684f0577d80?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 203,
        name: '法式软欧包',
        description: '外酥内软，搭配果酱更佳。',
        price: 20.0,
        image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 204,
        name: '抹茶千层蛋糕',
        description: '层次分明，抹茶香浓而不苦。',
        price: 32.0,
        image: 'https://images.unsplash.com/photo-1559622212-a40aaffd8ef8?auto=format&fit=crop&w=900&q=80'
      }
    ]
  },
  {
    id: 3,
    name: '汉堡之家',
    rating: 4.8,
    description: '厚实汉堡与黄金薯条，满足食欲。',
    tags: ['汉堡', '美式', '炸物'],
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
    menu: [
      {
        id: 301,
        name: '经典牛肉汉堡',
        description: '多汁牛肉饼搭配生菜、番茄与芝士。',
        price: 45.0,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 302,
        name: '香辣鸡腿堡',
        description: '炸鸡腿香辣脆嫩，口口满足。',
        price: 42.0,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 303,
        name: '芝士薯条',
        description: '热辣薯条撒上浓郁芝士粉。',
        price: 18.0,
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 304,
        name: '香甜玉米杯',
        description: '软糯玉米粒混合奶油，甜而不腻。',
        price: 16.0,
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80'
      }
    ]
  },
  {
    id: 4,
    name: '日式食堂',
    rating: 4.9,
    description: '精致寿司与手作定食，清新日式风。',
    tags: ['日料', '寿司', '定食'],
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80',
    menu: [
      {
        id: 401,
        name: '三文鱼刺身',
        description: '入口即化的鲜美三文鱼，配酱油芥末。',
        price: 58.0,
        image: 'https://images.unsplash.com/photo-1547592166-1159d0f8b4fc?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 402,
        name: '鳗鱼饭',
        description: '香甜鳗鱼与软糯米饭，浓郁日式风味。',
        price: 52.0,
        image: 'https://images.unsplash.com/photo-1534949775324-6c9967d65959?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 403,
        name: '照烧鸡肉定食',
        description: '日式照烧酱配嫩鸡肉，搭配时蔬。',
        price: 48.0,
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 404,
        name: '抹茶红豆卷',
        description: '抹茶蛋糕卷配红豆馅，甜而轻。',
        price: 28.0,
        image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80'
      }
    ]
  }
]

const currentRestaurant = computed(() => {
  return restaurants.find((restaurant) => restaurant.id === currentRestaurantId.value) || restaurants[0]
})

const cartItemCount = computed(() => cart.value.reduce((sum, item) => sum + item.quantity, 0))
const cartTotal = computed(() => cart.value.reduce((sum, item) => sum + item.dish.price * item.quantity, 0))

function goToRestaurant(id = 1) {
  currentRestaurantId.value = id
  currentView.value = 'restaurant'
  cart.value = []
}

function returnHome() {
  currentView.value = 'home'
  cart.value = []
}

function addToCart(dish) {
  const existing = cart.value.find((item) => item.dish.id === dish.id)
  if (existing) {
    existing.quantity += 1
  } else {
    cart.value.push({ dish, quantity: 1 })
  }
}

function changeQuantity(dish, quantity) {
  if (quantity <= 0) {
    cart.value = cart.value.filter((item) => item.dish.id !== dish.id)
    return
  }
  const item = cart.value.find((cartItem) => cartItem.dish.id === dish.id)
  if (item) item.quantity = quantity
}

function clearCart() {
  cart.value = []
}

function completePayment(method) {
  window.alert(`已选择 ${method}，支付完成！期待您再次光临。`)
  currentView.value = 'home'
  cart.value = []
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  padding: 24px;
  background: radial-gradient(circle at top left, rgba(255, 141, 66, 0.18), transparent 35%),
    linear-gradient(180deg, #fff7ee 0%, #fff2e7 100%);
  color: #3b2a18;
}

.hero-card,
.checkout-card,
.restaurant-detail {
  background: rgba(255, 255, 255, 0.94);
  border-radius: 28px;
  box-shadow: 0 28px 60px rgba(255, 140, 66, 0.16);
  padding: 28px;
}

.hero-card {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 24px;
  align-items: start;
  overflow: hidden;
  backdrop-filter: blur(16px);
}

.hero-content {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.eyebrow {
  margin: 0;
  color: #ff7a18;
  font-size: 0.9rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero-card h1,
.checkout-card h1,
.detail-header h1 {
  margin: 0;
  font-size: clamp(2rem, 3.2vw, 3rem);
  line-height: 1.05;
}

.hero-description {
  margin: 0;
  color: #7f5a3a;
  font-size: 1rem;
  line-height: 1.8;
  max-width: 560px;
}

.hero-tags,
.detail-tags {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  color: #9f7148;
  font-size: 0.95rem;
}

.hero-tags span,
.detail-tags span {
  background: rgba(255, 242, 231, 0.75);
  padding: 8px 14px;
  border-radius: 999px;
}

.enter-button,
.restaurant-button,
.complete-button {
  width: fit-content;
  border-radius: 999px;
  padding: 14px 32px;
  font-size: 1rem;
  box-shadow: 0 16px 30px rgba(255, 122, 24, 0.2);
  background: linear-gradient(180deg, #ff8e3b 0%, #ff6a18 100%);
  color: #fff;
  border: none;
}
.hero-preview {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 320px;
  background: linear-gradient(180deg, #fff5ee 0%, #fff0e6 100%);
  border-radius: 24px;
  padding: 22px;
  box-shadow: inset 0 0 0 1px rgba(255, 124, 17, 0.08);
}

.preview-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  border-radius: 999px;
  background: #ff7a45;
  color: #fff;
  font-weight: 600;
  width: fit-content;
}

.preview-list {
  display: grid;
  gap: 14px;
}

.preview-item {
  display: grid;
  grid-template-columns: 70px 1fr;
  gap: 14px;
  align-items: center;
  padding: 14px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 18px 36px rgba(255, 128, 66, 0.12);
}

.preview-item img {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 18px;
}

.preview-item strong {
  display: block;
  font-size: 1rem;
  margin-bottom: 6px;
}

.preview-item p {
  margin: 0;
  color: #7f5a3a;
  font-size: 0.95rem;
  line-height: 1.5;
}

.restaurant-grid {
  margin-top: 28px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.restaurant-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 24px 50px rgba(255, 132, 52, 0.14);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.restaurant-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 30px 60px rgba(255, 132, 52, 0.18);
}

.restaurant-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.restaurant-body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.restaurant-title-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}

.restaurant-title-row h2 {
  margin: 0;
  font-size: 1.3rem;
}

.restaurant-title-row p {
  margin: 8px 0 0;
  color: #7f5a3a;
  line-height: 1.75;
}

.restaurant-rating {
  color: #ff7a18;
  font-weight: 700;
  min-width: 72px;
  text-align: right;
}

.restaurant-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.restaurant-tags span {
  background: #fff0e6;
  color: #b46b3e;
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 0.88rem;
}

.restaurant-button {
  width: fit-content;
  border-radius: 999px;
  padding: 12px 28px;
}

.back-button {
  border: none;
  background: transparent;
  color: #ff7a18;
  font-size: 0.95rem;
  margin-bottom: 18px;
  cursor: pointer;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: flex-start;
  flex-wrap: wrap;
}

.restaurant-detail-body {
  margin-top: 28px;
  display: grid;
  grid-template-columns: 1.4fr 0.85fr;
  gap: 24px;
}

.menu-panel {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.menu-panel h2,
.cart-header h2 {
  margin: 0;
  font-size: 1.5rem;
}

.menu-list {
  display: grid;
  gap: 18px;
}

.dish-card {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 14px;
  align-items: center;
  padding: 18px;
  border-radius: 24px;
  background: #fff8f1;
  box-shadow: 0 16px 30px rgba(255, 142, 67, 0.12);
}

.dish-card img {
  width: 140px;
  height: 140px;
  object-fit: cover;
  border-radius: 22px;
}

.dish-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}

.dish-info strong {
  display: block;
  font-size: 1.1rem;
}

.dish-info p {
  margin: 0;
  color: #7f5a3a;
  line-height: 1.7;
}

.dish-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.price {
  color: #d9572d;
  font-size: 1.15rem;
  font-weight: 700;
}

.cart-panel {
  padding: 22px;
  border-radius: 28px;
  background: linear-gradient(180deg, #fff8f3 0%, #fff3eb 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 166, 119, 0.12);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
}

.cart-header p {
  margin: 6px 0 0 0;
  color: #7f5a3a;
}

.cart-badge {
  color: #fff;
  background: #ff7a45;
  padding: 10px 16px;
  border-radius: 999px;
  font-weight: 700;
}

.cart-items {
  display: grid;
  gap: 14px;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.92);
}

.cart-item-image {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 16px;
}

.cart-item-details {
  flex: 1;
}

.cart-item strong {
  display: block;
}

.cart-item p {
  margin: 8px 0 0;
  color: #7f5a3a;
}

.item-actions {
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-end;
}

.cart-buttons {
  display: flex;
  gap: 8px;
}

.small-btn {
  min-width: 34px;
  min-height: 34px;
  border: 1px solid #ffb78a;
  background: #fff;
  color: #d9572d;
  border-radius: 50%;
  cursor: pointer;
}

.cart-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0;
  border-top: 1px solid rgba(255, 157, 92, 0.24);
  border-bottom: 1px solid rgba(255, 157, 92, 0.24);
  margin: 10px 0;
}

.cart-actions {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.empty-cart {
  padding: 32px 18px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.8);
  color: #8c6a4b;
}

.checkout-page {
  padding: 18px 0;
}

.checkout-card {
  max-width: 920px;
  margin: 0 auto;
  padding: 36px;
}

.checkout-header {
  margin-bottom: 28px;
}

.payment-options {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 28px;
}

.payment-button {
  border: none;
  border-radius: 24px;
  padding: 22px 18px;
  font-size: 1rem;
  cursor: pointer;
  color: #fff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.payment-button:hover {
  transform: translateY(-2px);
}

.payment-button.wechat {
  background: linear-gradient(180deg, #37b24d 0%, #1b6b33 100%);
}

.payment-button.alipay {
  background: linear-gradient(180deg, #1677ff 0%, #0f4fbc 100%);
}

.payment-button.other {
  background: linear-gradient(180deg, #ff9f43 0%, #d97706 100%);
}

.payment-summary {
  display: grid;
  gap: 18px;
  padding: 24px 20px;
  border-radius: 24px;
  background: #fff7f0;
  box-shadow: inset 0 0 0 1px rgba(255, 146, 76, 0.1);
  margin-bottom: 24px;
}

.payment-summary div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.payment-summary span {
  color: #7f5a3a;
}

.payment-summary strong {
  font-size: 1.1rem;
}

@media (max-width: 1024px) {
  .hero-card,
  .restaurant-detail-body,
  .payment-options {
    grid-template-columns: 1fr;
  }

  .restaurant-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .home-page {
    padding: 18px;
  }

  .hero-card,
  .checkout-card,
  .restaurant-detail {
    padding: 20px;
  }

  .preview-item {
    grid-template-columns: 60px 1fr;
  }

  .restaurant-image {
    height: 180px;
  }

  .dish-card {
    grid-template-columns: 1fr;
  }

  .dish-card img {
    width: 100%;
    height: 220px;
  }

  .cart-buttons {
    justify-content: flex-end;
  }
}
</style>
