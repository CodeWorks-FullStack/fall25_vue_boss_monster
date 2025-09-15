<!-- NOTE script is our JS -->
<script setup>
import { reactive } from 'vue';


// NOTE vue considers this STATIC data, doesn't watch for changes, doesn't update the page
// const boss = {
//   name: 'Orangus the putrid',
//   img: 'https://em-content.zobj.net/source/twitter/348/orangutan_1f9a7.png',
//   health: 45,
//   maxHealth: 50,
//   level: 1
// }
// NOTE reactive tells vue, this will update in the future, watch for those updates and change the page as needed
const boss = reactive({
  name: 'Orangus the putrid',
  img: 'https://em-content.zobj.net/source/twitter/348/orangutan_1f9a7.png',
  health: 45,
  maxHealth: 50,
  level: 1
})

function hurtBoss() {
  boss.health -= 5
  console.log('💀🤺', boss)
  if (boss.health <= 0) {
    boss.name = 'Orangus the Dead'
  }
}

</script>

<!-- NOTE template is our HTML -->
<template>
  <header class="bg-black text-pink text-center border-bottom border-2 border-pink">
    <h2>Boss Monster 💀</h2>
  </header>
  <main class="container my-5">
    <section class="row">
      <div class="col-sm-6 border">
        Heroes
      </div>
      <div class="col-sm-6 text-center">
        <h4>{{ boss.name }}</h4>
        <img @click="hurtBoss()" class="img-fluid boss-img" :src="boss.img" alt="">
        <div>
          <span>{{ boss.health }}</span>/<span>{{ boss.maxHealth }}</span>
        </div>
      </div>
    </section>
  </main>
  <footer class=" text-center bg-dark text-secondary">
    Made with <i class="mdi mdi-heart text-pink"></i> by lil-monsters
  </footer>
</template>


<!-- NOTE style is CSS (scss) -->
<style lang="scss">
body {
  background-color: rgb(27, 26, 26);
  color: var(--bs-light);
}

.boss-img {
  filter: hue-rotate(45deg);
}
</style>
