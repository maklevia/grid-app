import {GameOfLifeLogic} from "./logic/gameOfLifeLogic.js";
import {GridUI} from "../ui/gridUI.js";
import {GridController} from "../controller/gridController.js";

export class GameOfLifeController {
  playbackTimeout = null;
  isStarted = false;

  constructor(rootElement) {
    this.rootElement = rootElement;
  }

  initializeGameOfLife() {
    this.abstractGrid = new GameOfLifeLogic();
    this.gridUI = new GridUI();
    this.gridUI.createGrid(this.rootElement, this.abstractGrid.grid.copyOfGrid);
    this.controls = new GridController(this);

    this.controls.addListenerToCells();

    this.controls.addListenersToAllButtons("gameOfLife");
  }

  start() {
    this.isStarted = true;
    this.gridUI.changeActiveButton(this.isStarted)
    clearInterval(this.playbackTimeout);
    this.playbackTimeout = setInterval(() => {
      this.abstractGrid.iterate();
      this.controls.syncUIWithGrid('dead', 'alive');
    }, 300)
  }


  // addListenersToControls () {
  //   const startBtn = document.querySelector('#start');
  //   startBtn.addEventListener('click', () => this.start());

  //   const stopBtn = document.querySelector('#stop');
  //   stopBtn.addEventListener('click', () => this.controls.stop());

  //   const resetBtn = document.querySelector('#reset');
  //   resetBtn.addEventListener('click', () => this.controls.reset());

  //   const randomBtn = document.querySelector('#random');
  //   randomBtn.addEventListener('click', () => this.randomize());

  //   const sizeField = document.querySelector('#field');
  //   sizeField.value = this.abstractGrid.grid.gridSize;
  //   sizeField.addEventListener('change', () => {
  //     this.controls.changeSizeWithField(sizeField);
  //   })

  //   const increaseBtn = document.querySelector('#increase');
  //   increaseBtn.addEventListener('click', () => this.controls.increaseGridSize(1, sizeField));

  //   const decreaseBtn = document.querySelector('#decrease');
  //   decreaseBtn.addEventListener('click', () => this.controls.decreaseGridSize(1, sizeField));

  //   const copyBtn = document.querySelector('#copy');
  //   copyBtn.addEventListener('click', () => this.abstractGrid.grid.copyGridToClipboard());

  //   const pasteBtn = document.querySelector('#paste');
  //   pasteBtn.addEventListener('click', () => this.controls.pasteGrid());

  //   const applyColorsBtn = document.querySelector('#color-button');
  //   applyColorsBtn.addEventListener('click', () => {
  //     this.gridUI.changeColorOfCells();
  //     if (this.isStarted) {
  //       this.controls.stop();
  //     }
  //   })

  //   this.buttonControls.addListenerToMenu();
  // }

  randomize () {
    if (this.isStarted) {
      this.controls.stop();
    }
    this.abstractGrid.grid.randomizeGrid(0.35);
    this.controls.syncUIWithGrid('dead', 'alive');
  }

}

