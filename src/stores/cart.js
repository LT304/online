import { defineStore } from 'pinia'
export const useCartStore = defineStore('cart', {
  state: () => ({
    cartList: []
  }),
  actions: {
    // 添加商品
    addGoods(dish) {
      const has = this.cartList.find(v => v.id === dish.id)
      if(has) {
        has.count++
      } else {
        this.cartList.push({...dish, count: 1})
      }
    },
    // 修改数量
    changeNum(item, num) {
      item.count += num
      if(item.count <= 0) {
        const idx = this.cartList.findIndex(v=>v.id===item.id)
        this.cartList.splice(idx,1)
      }
    },
    // 计算总价
    getTotal() {
      return this.cartList.reduce((sum,item)=>sum + item.price*item.count, 0)
    }
  }
})