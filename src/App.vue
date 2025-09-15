<!-- NOTE script is our JS -->
<script setup>
import { computed, onMounted, onUpdated, reactive } from 'vue';
import { AppState } from './AppState.js';
import { gameService } from './services/GameService.js';
import Shop from './components/Shop.vue';




// NOTE vue considers this STATIC data, doesn't watch for changes, doesn't update the page
// const boss = {
//   name: 'Orangus the putrid',
//   img: 'https://em-content.zobj.net/source/twitter/348/orangutan_1f9a7.png',
//   health: 45,
//   maxHealth: 50,
//   level: 1
// }
// NOTE reactive tells vue, this will update in the future, watch for those updates and change the page as needed
// const boss = reactive({
//   name: 'Orangus the putrid',
//   img: 'https://em-content.zobj.net/source/twitter/348/orangutan_1f9a7.png',
//   health: 45,
//   maxHealth: 50,
//   level: 1
// })
// REVIEW moved boss to the AppState

const bossHealthBarPercent = computed(() => {
  const boss = AppState.boss
  const percent = (boss.health / boss.maxHealth) * 100
  return `width: ${percent}%`
})

function hurtBoss() {
  // AppState.boss.health -= 5
  // console.log('💀🤺', AppState.boss)
  // if (AppState.boss.health <= 0) {
  //   AppState.boss.name = 'Orangus the Dead'
  // }
  // REVIEW business logic moved to service
  gameService.hurtBoss()
}

function hurtHeroes() {
  gameService.hurtHeroes()
}

function startGame() {
  gameService.startNewBoss()
}

// setInterval(hurtHeroes, 5000)
// NOTE onMounted is a "lifeCycle hook" that runs when the App.vue is "Mounted"
onMounted(() => {
  setInterval(hurtHeroes, 5000)
})

// onUpdated(() => console.log('page changed'))

</script>

<!-- NOTE template is our HTML -->
<template>
  <header class="bg-black text-pink text-center border-bottom border-2 border-pink">
    <h2>Boss Monster 💀</h2>
  </header>
  <main class="container my-5">
    <section class="row">
      <div class="col-sm-6 border">
        <!-- <button @click="hurtHeroes()">test</button> -->

        <!-- NOTE repeat HTML elements and data using arrays of data -->
        <section v-for="hero in AppState.heroes" :key="hero.name" class="row">
          <div class="col-4">
            <img class="img-fluid" :src="hero.img">
            <div class="text-center">{{ hero.name }}</div>
          </div>
          <div class="col-8">
            <div>🗡️: {{ hero.damage }}</div>
            <div>health:</div>
            <div class="progress">
              <div class="progress-bar bg-teal" :style="hero.HeroHealthBarWidth">
                <div>{{ hero.health }}/{{ hero.maxHealth }}</div>
              </div>
            </div>
          </div>
        </section>



      </div>
      <!-- NOTE don't show the boss details when there isn't one -->
      <!-- in the AppState the boss starts null -->
      <div v-if="AppState.boss" class="col-sm-6 text-center" :class="`level-${AppState.boss.level}`">
        <h4>{{ AppState.boss.name }}
          <span v-if="AppState.boss.isAlive">{{ AppState.boss.title }}</span>
          <span v-else>the dead</span>
          <sup class="text-secondary">lv. {{ AppState.boss.level }}</sup>
        </h4>
        <img @click="hurtBoss()" class="img-fluid boss-img" :class="{ 'dead': !AppState.boss.isAlive }"
          :src="AppState.boss.img" alt="ugly orangutan"
          :style="`--hue-rotate: ${AppState.boss.hueRotation}; --boss-scale: ${AppState.boss.bossScale}`">
        <div>
          <div class="progress">
            <div class="progress-bar bg-boss-monster text-light" :style="bossHealthBarPercent">
              <div>
                <span>{{ AppState.boss.health }}</span>/<span>{{ AppState.boss.maxHealth }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="col-sm-6">
        <button @click="startGame()" class="btn btn-dark text-danger fw-bold w-100 h-100">Start Game</button>
      </div>
    </section>
    <!-- NOTE shop is a component created and injected into this location -->
    <Shop />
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
  user-select: none;
  filter: hue-rotate(var(--hue-rotate));
  transform: scale(var(--boss-scale)) rotate(0deg);
  transition: transform .5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.boss-img:active {
  filter: hue-rotate(var(--hue-rotate)) contrast(0) brightness(10);
  transform: scale(calc(var(--boss-scale) * .9)) rotate(15deg);
}

.boss-img.dead {
  transform: scale(calc(var(--boss-scale) *1.25), calc(var(--boss-scale)*.25));
  transform-origin: bottom;
  filter: hue-rotate(var(--hue-rotate)) contrast(.75) brightness(.8);
}

.progress {
  position: relative;
  z-index: 999;
}

.level-3 {
  filter: hue-rotate(10deg) drop-shadow(0px 0px 5px rgba(150, 231, 255, 0.555));
}

.level-4 {
  filter: hue-rotate(20deg) drop-shadow(0px 0px 10px rgba(244, 150, 255, 0.812));
}
</style>
