import '../src/style.css'
import '../style.css'
import './gameOfLife.css'
import {GameOfLifeController} from "../src/gameOfLife/gameOfLifeController.js";



document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.wrapper');
  const gameOfLife = new GameOfLifeController(wrapper);
  gameOfLife.initializeGameOfLife();
})
