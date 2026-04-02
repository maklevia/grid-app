export class GridController {
  constructor(stateInstance) {
    this.state = stateInstance;
  }

  addListenerToCells() {
    const wrapper = this.state.rootElement;

    wrapper.addEventListener('click', (event) => {
      if (event.target.classList.contains('cell')) {
        const [rowId, colId] = event.target.id.split(' - ');

        this.state.gridUI.toggleCell(event.target);
        this.state.abstractGrid.grid.toggleCellValue(rowId, colId);
      }
    })
  }

  syncUIWithGrid(inactiveClassName, activeClassName) {
    const allCells = this.state.gridUI.getAllCells();
    allCells.forEach((cell) => {
      const [rowId, colId] = this.state.gridUI.getCellId(cell);
      const cellClassList = this.state.gridUI.getCellClasses(cell);
      const gridValue = this.state.abstractGrid.grid.getCellValue(rowId, colId);
      if (cellClassList.contains(activeClassName) && !gridValue) {
        this.state.gridUI.toggleCell(cell);
      } else if (cellClassList.contains(inactiveClassName) && gridValue) {
        this.state.gridUI.toggleCell(cell);
      }
    })
  }

  stop() {
    this.state.isStarted = false;
    this.state.gridUI.changeActiveButton(this.state.isStarted);
    clearInterval(this.state.playbackTimeout);
    this.state.playbackTimeout = null;
  }

  reset(isMaze = false) {
    if (this.state.isStarted) {
      this.stop();
    }
    this.state.abstractGrid.grid.recreateGridWithValue(false);
    this.state.gridUI.resetCells();
    if(isMaze) {
      this.state.abstractGrid.resetMaze();
      this.state.mazeUI.clearPathAndVisitedCells(this.state.gridUI.getAllCells());
    }
  }

  increaseGridSize(sizeToIncrease, sizeField, isMaze = false) {
    if (this.state.isStarted) {
      this.stop();
    }

    for (let i = 0; i < sizeToIncrease; i++) {
      const gridSize = this.state.abstractGrid.grid.gridSize;
      this.state.gridUI.increaseGridUI(this.state.rootElement, gridSize);
      this.state.abstractGrid.grid.increaseGrid();

      this.state.gridUI.disableSizeButtons(this.state.abstractGrid.grid.gridSize);
    }
    sizeField.value = this.state.abstractGrid.grid.gridSize;

    if(isMaze) {
      this.state.abstractGrid.resetMaze();
      this.state.mazeUI.clearPathAndVisitedCells(this.state.gridUI.getAllCells());
    }
  }

  decreaseGridSize(sizeToRemove, sizeField, isMaze = false) {
    if (this.state.isStarted) {
      this.stop();
    }

    for (let i = 0; i < sizeToRemove; i++) {
      const gridSize = this.state.abstractGrid.grid.gridSize;
      this.state.gridUI.decreaseGridUI(this.state.rootElement, gridSize);
      this.state.abstractGrid.grid.decreaseGrid();

      this.state.gridUI.disableSizeButtons(this.state.abstractGrid.grid.gridSize);
    }
    sizeField.value = this.state.abstractGrid.grid.gridSize;

    if(isMaze) {
      this.state.abstractGrid.resetMaze();
      this.state.mazeUI.clearPathAndVisitedCells(this.state.gridUI.getAllCells());
    }
  }

  changeSizeWithField(sizeField, isMaze = false) {
    const sizeValue = Number(sizeField.value);
    if (this.validateGridSizeInput(sizeField)) {
      if (sizeValue > this.state.abstractGrid.grid.gridSize) {
        this.increaseGridSize(sizeValue - this.state.abstractGrid.grid.gridSize, sizeField);
      } else if (sizeValue < this.state.abstractGrid.grid.gridSize) {
        this.decreaseGridSize(this.state.abstractGrid.grid.gridSize - sizeValue, sizeField);
      }
    }

    if(isMaze) {
      this.state.abstractGrid.resetMaze();
      this.state.mazeUI.clearPathAndVisitedCells(this.state.gridUI.getAllCells());
    }
  }

  validateGridSizeInput(sizeField) {
    const sizeValue = Number(sizeField.value);
    if (sizeValue < 2 || sizeValue > 50 || !Number.isInteger(sizeValue)) {
      alert('Incorrect logic size!');
      sizeField.value = this.state.abstractGrid.grid.gridSize;
      return false;
    }
    return true;
  }

  async pasteGrid() {
    try {
      if(this.state.isStarted) {
        this.stop();
      }

      const sizeField = document.getElementById('field');

      const gridStringToPaste = await navigator.clipboard.readText();
      const gridToPaste = JSON.parse(gridStringToPaste);
      const gridToPasteSize = gridToPaste.length;
      const gridSize = this.state.abstractGrid.grid.gridSize;

      if (gridToPasteSize > gridSize) {
        const sizeToAdd = gridToPasteSize - gridSize;
        this.increaseGridSize(sizeToAdd, sizeField);
      } else if (gridToPasteSize < gridSize) {
        const sizeToRemove = gridSize - gridToPasteSize;
        this.decreaseGridSize(sizeToRemove, sizeField);
      }

      this.state.abstractGrid.grid.updateGrid(gridToPaste);
      this.syncUIWithGrid(this.state.gridUI.inactiveClassName, this.state.gridUI.activeClassName );

    } catch (err) {
      console.error("Failed to paste:", err);
      alert("Clipboard does not contain a valid logic pattern.");
    }
  }

  addListenersToAllButtons (typeOfGame) {
    const menuBtn = document.querySelector('#menuBtn');
    menuBtn.addEventListener('click', () => {
      window.location.href = '/Users/mariiaklevchuk/WebstormProjects/grid-app/index.html'
    })

    const startBtn = document.getElementById('start');
    startBtn.addEventListener('click', () => {
      this.state.start();
    })

    const stopBtn = document.getElementById('stop');
    stopBtn.addEventListener('click', () => {
      this.stop();
    })

    const resetBtn = document.getElementById('reset');
    resetBtn.addEventListener('click', () => {
      switch(typeOfGame){
        case 'maze':
          this.reset(true);
          break;
        
        case 'gameOfLife':
          this.reset();
          break;
      }
  
    })

    const sizeField = document.querySelector('#field');
    sizeField.value = this.state.abstractGrid.grid.gridSize;
    sizeField.addEventListener('change', () => {
      switch(typeOfGame){
        case 'maze':
          this.changeSizeWithField(sizeField, true);
          break;
        
        case 'gameOfLife':
          this.changeSizeWithField(sizeField);
          break;
      }
      
    })

    const increaseBtn = document.querySelector('#increase');
    increaseBtn.addEventListener('click', () => {
      switch(typeOfGame){
        case 'maze':
          this.increaseGridSize(1, sizeField, true);
          break;
        
        case 'gameOfLife':
          this.increaseGridSize(1, sizeField);
          break;
      }
      
    });

    const decreaseBtn = document.querySelector('#decrease');
    decreaseBtn.addEventListener('click', () => {
      switch(typeOfGame){
        case 'maze':
          this.decreaseGridSize(1, sizeField, true);
          break;
        
        case 'gameOfLife':
          this.decreaseGridSize(1, sizeField);
          break;
      }
      
    });

    const copyBtn = document.querySelector('#copy');
    copyBtn.addEventListener('click', () => this.state.abstractGrid.grid.copyGridToClipboard());

    const pasteBtn = document.querySelector('#paste');
    pasteBtn.addEventListener('click', () => this.pasteGrid());

    if (typeOfGame == "gameOfLife") {
      const randomBtn = document.querySelector('#random');
      randomBtn.addEventListener('click', () => this.state.randomize());

    const applyColorsBtn = document.querySelector('#color-button');
    applyColorsBtn.addEventListener('click', () => {
      console.log(this.state.gridUI);
      this.state.gridUI.changeColorOfCells();
      if (this.state.isStarted) {
        this.stop();
      }
    })
    }
  }
}