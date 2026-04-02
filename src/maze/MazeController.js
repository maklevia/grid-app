
import {GridUI} from "../ui/gridUI.js";
import {GridController} from "../controller/gridController.js";
import {MazeUI} from "./UI/mazeUI.js";


export class MazeController {
  playbackTimeout = null;
  isStarted = false;

  constructor(rootElement) {
    this.rootElement = rootElement;
  }


  initialize(MazeLogic) {
    this.abstractGrid = new MazeLogic();
    this.gridUI = new GridUI
    ({
      activeClassName: 'wall',
      inactiveClassName: 'just-cell'
    });
    this.gridUI.createGrid(this.rootElement, this.abstractGrid.grid.copyOfGrid);
    this.gridController = new GridController(this);
    this.mazeUI = new MazeUI();

    this.gridController.addListenerToCells();

    this.gridController.addListenersToAllButtons("maze");
}

  start () {
    clearInterval(this.playbackTimeout)
    this.isStarted = true;
    this.gridUI.changeActiveButton(this.isStarted);

    this.playbackTimeout = setInterval(() => {
      this.abstractGrid.solveStep();
      this.mazeUI.drawCurrentPath(this.abstractGrid.getHistory(), this.abstractGrid.getCurrentPath());

      if (this.abstractGrid.isFinished) {
        this.gridController.stop();
      }
    }, 100)

  }

//   addListenersToControls () {
   



//     const sizeField = document.querySelector('#field');
//     sizeField.value = this.abstractGrid.grid.gridSize;
//     sizeField.addEventListener('change', () => {
//       this.gridController.changeSizeWithField(sizeField);
//       this.bfsUI.clearPathAndVisitedCells(this.gridUI.getAllCells());
//       this.abstractGrid.resetMaze();
//     })

//     const increaseBtn = document.querySelector('#increase');
//     increaseBtn.addEventListener('click', () => {
//       this.gridController.increaseGridSize(1, sizeField);
//       this.bfsUI.clearPathAndVisitedCells(this.gridUI.getAllCells());
//       this.abstractGrid.resetMaze();
//     });

//     const decreaseBtn = document.querySelector('#decrease');
//     decreaseBtn.addEventListener('click', () => {
//       this.gridController.decreaseGridSize(1, sizeField);
//       this.bfsUI.clearPathAndVisitedCells(this.gridUI.getAllCells());
//       this.abstractGrid.resetMaze();
//     });

//     const copyBtn = document.querySelector('#copy');
//     copyBtn.addEventListener('click', () => this.abstractGrid.grid.copyGridToClipboard());

//     const pasteBtn = document.querySelector('#paste');
//     pasteBtn.addEventListener('click', () => this.gridController.pasteGrid());

//     //this.buttonControls.addListenerToMenu();
//   }

}