import '../src/style.css'
import '../style.css'
import './dfs.css'
import {MazeController} from "../src/maze/MazeController.js";
import { DFSLogic } from '../src/maze/logic/mazeLogic.js';

document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.querySelector('.wrapper');
  const dfs = new MazeController(wrapper);
  dfs.initialize(DFSLogic);
})