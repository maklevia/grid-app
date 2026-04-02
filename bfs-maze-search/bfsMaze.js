import '../src/style.css'
import '../style.css'
import './bfs.css'
import { BFSLogic } from '../src/maze/logic/mazeLogic.js';
import { MazeController } from '../src/maze/MazeController.js';

document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.wrapper');
  const bfs = new MazeController(wrapper);
  bfs.initialize(BFSLogic);
})