<script setup>
  import { ref } from 'vue'
  let price = 2499
  let quantity = ref(1);
  function increase(){
    quantity.value ++;
  }
  function decrease(){
    if (quantity.value > 1){
      quantity.value --;
    }
  }
  function reset(){
    quantity.value = 1;
  }
</script>

<template>
  <main class="shop">
    <h1>Vue shop</h1>
    <article class="product-card">
      <img src = "/assets/images/1.jpg" alt="Бездротові навушники">
      <h2>Бездротові навушники</h2>
      <p class="description">Bluetooth 5.4, до 40 годин роботи</p>
      <p class="price">2499грн</p>
      <div class="quantity">
        <span>Кількість:</span>
        <button type="button" @click = 'decrease'>-</button>
        <span>{{ quantity }}</span>
        <button type="button" @click = 'increase'>+</button>
      </div>
      <p class="total">Загальна вартість: {{ price * quantity }} грн.</p>
      <button class="reser" type="button" @click = 'reset'>Скинути кількість</button>
    </article>
  </main>
</template>

<style scoped>
*{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body{
  background: #f1f5f9;
  color: #fff;
}
.shop{
  max-width: 420px;
  margin: 40px auto;
  padding: 0 15px;
}
h1{
  text-align: center;
  color: #147d43;
  margin-bottom: 20px;
}
.product-card{
  padding: 20px;
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
}
.product-card img{
  width: 100%;
  height: 220px;
  object-fit: contain;
  border-radius: 15px;
}
h2{
  font-size: 25px;
  margin: 20px 0 10px 0;
}
.description{
  color: #147d43;
  margin-bottom: 20px;
}
.price{
  font-size: 25px;
  font-weight: bold;
}
.quantity{
  display: flex;
  align-items: center;
  gap: 15px;
}
.quantity span:first-child{
  margin-right: auto;
}

button{
  border: 0;
  border-radius: 5px;
  background: #16845b;
  color: #fff;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  padding: 10px 15px;
}

button:hover{
  background: #0a3726;
}
.number{
  min-width: 25px;
  text-align: center;
  font-weight: bold;
}
.total{
  border-top: 1px solid #e2e8f0;
  padding: 15px 0;
  margin: 20px 0;
  font-weight: bold;
  color: #3f8ce8;
}
</style>
