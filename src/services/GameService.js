import { AppState } from "@/AppState.js"


class GameService {
  boostMaxHealth() {
    AppState.gold -= 25
    AppState.heroes.forEach(hero => {
      hero.maxHealth = Math.round(1.25 * hero.maxHealth)
    })
  }
  increaseHeroDamage() {
    AppState.gold -= 15
    AppState.heroes.forEach(hero => {
      hero.damage = Math.round(1.5 * hero.damage)
    })
  }
  healHeroes() {
    AppState.gold -= 5
    AppState.heroes.forEach(hero => {
      hero.health += 15
      if (hero.health > hero.maxHealth) hero.health = hero.maxHealth
    })
  }
  hurtHeroes() {
    if (AppState.boss == null || AppState.boss.isAlive == false) return

    AppState.heroes.forEach(hero => {
      hero.health -= AppState.boss.damage * AppState.boss.level
      if (hero.health <= 0) hero.health = 0
    })
  }

  hurtBoss() {
    let damageToDeal = 0
    AppState.heroes.forEach(h => {
      if (h.health <= 0) return // stop this cycle of the forEach
      damageToDeal += h.damage
    })
    AppState.boss.health -= damageToDeal
    console.log('💀🤺', damageToDeal, AppState.boss)
    if (AppState.boss.health <= 0) {
      AppState.boss.health = 0
      // AppState.boss.name = 'Orangus the Dead'
      // AppState.boss.isAlive = false
      AppState.gold += 25 * AppState.boss.level
    }
  }

  startNewBoss() {
    const oldBoss = AppState.boss
    if (oldBoss) {
      console.log('Defeated', oldBoss.name);
      oldBoss.level += 1
      oldBoss.maxHealth = oldBoss.maxHealth * oldBoss.level
      oldBoss.health = oldBoss.maxHealth
      AppState.bossList.push(oldBoss)
    }
    const nextBoss = AppState.bossList.shift() // grab first boss off the list, make them the boss to fight
    console.log('now fighting', nextBoss)
    AppState.boss = nextBoss
  }
}


export const gameService = new GameService()