<script setup>
import { AppState } from '@/AppState.js';
import { gameService } from '@/services/GameService.js';
import { reactive } from 'vue';



function healHeroes() {
  // if (AppState.gold < 5) return alert('cant buy')
  console.log('➕🧪')
  gameService.healHeroes()
}

function increaseHeroDamage() {
  console.log('➕🗡️')
  gameService.increaseHeroDamage()
}

function boostMaxHealth() {
  console.log('➕💗')
  gameService.boostMaxHealth()
}

function fightNextBoss() {
  gameService.startNewBoss()
}

</script>

<template>
  <section class="row mt-4 g-1">
    <h4 class="text-center"><i class="mdi mdi-store"></i> Ye Ol Shop</h4>
    <hr />

    <div class="col-12 fs-3 mb-2">
      <span>Gold: </span>
      <i class="mdi mdi-circle-multiple text-yellow"></i>
      {{ AppState.gold }}
    </div>

    <div class="col-md-4">
      <button :disabled="AppState.gold < 5" @click="healHeroes()" class="btn btn-teal w-100">
        <i class="mdi mdi-flask-plus"></i> Heal Heroes
        <span><i class="mdi mdi-circle text-yellow"></i> 5</span>
      </button>
    </div>
    <div class="col-md-4">
      <button :disabled="AppState.gold < 15" @click="increaseHeroDamage()" class="btn btn-orange w-100">
        <i class="mdi mdi-sword"></i> Increase Hero Damage
        <span><i class="mdi mdi-circle text-yellow"></i> 15</span>
      </button>
    </div>
    <div class="col-md-4">
      <button :disabled="AppState.gold < 25" @click="boostMaxHealth()" class="btn btn-indigo w-100">
        <i class="mdi mdi-heart-plus"></i> Boost Max Health
        <span><i class="mdi mdi-circle text-yellow"></i> 25</span>
      </button>
    </div>

    <div class="col-12 mt-4">
      <button v-if="!AppState.boss?.isAlive" @click="fightNextBoss()"
        class="btn btn-dark w-100 text-danger fs-3 fw-bold"> <i class="mdi mdi-skull"></i> Fight Next
        Boss <i class="mdi mdi-sword-cross"></i></button>
    </div>
  </section>
</template>