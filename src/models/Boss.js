import { Hero } from "./Hero.js";

// 💭 All the bosses are fallen heroes in mick head cannon of this app
export class Boss extends Hero {
  constructor(data) {
    super(data)
    this.title = data.title // the putrid
    this.level = data.level || 1
    this.hueRotation = data.hueRotation || `45deg`
    this.healBarColor = data.healBarColor || 'pink'
  }

  get isAlive() {
    return this.health > 0
  }

  get bossScale() {
    return `${this.level * .25 + .5}`
  }
}