

export class Hero {
  constructor(data) {
    this.name = data.name
    this.img = data.img
    this.health = data.health
    this.maxHealth = this.health
    this.damage = data.damage
  }


  get HeroHealthBarWidth() {
    const percent = (this.health / this.maxHealth) * 100
    return `width: ${percent}%`
  }
}