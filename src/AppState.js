import { reactive } from 'vue'
import { Hero } from './models/Hero.js'
import { Boss } from './models/Boss.js'

// NOTE AppState is a reactive object to contain app level data
export const AppState = reactive({

  gold: 0,

  /** @type {Boss} */
  boss: null,

  heroes: [
    new Hero({
      name: 'Onyx',
      img: 'https://em-content.zobj.net/source/huawei/375/singer_1f9d1-200d-1f3a4.png',
      health: 25,
      damage: 5
    }),
    new Hero({
      name: 'Antman',
      img: 'https://em-content.zobj.net/source/animated-noto-color-emoji/427/ant_1f41c.gif',
      health: 5,
      damage: 10
    }),
    new Hero({
      name: 'Remy Rat',
      img: 'https://em-content.zobj.net/source/apple/419/rat_1f400.png',
      health: 10,
      damage: 2
    }),
  ],


  bossList: [
    new Boss({
      name: 'Ritticus',
      title: 'the Rat',
      img: 'https://em-content.zobj.net/source/twitter/348/rat_1f400.png',
      hueRotation: `115deg`,
      health: 50,
      damage: 2,
    }),
    new Boss({
      name: 'Sarah',
      title: 'the Sssalty Ssssea Sssserpent',
      img: 'https://em-content.zobj.net/source/twitter/348/snake_1f40d.png',
      hueRotation: '90deg',
      health: 100,
      damage: 3,
    }),
    new Boss({
      name: 'Orangus',
      title: 'the putrid',
      img: 'https://em-content.zobj.net/source/twitter/348/orangutan_1f9a7.png',
      health: 175,
      damage: 5,
    }),
    new Boss({
      name: 'Orangus',
      title: 'the Tainted',
      img: 'https://em-content.zobj.net/source/twitter/348/orangutan_1f9a7.png',
      health: 275,
      damage: 7,
      hueRotation: '130deg'
    }),
  ]


})

