export class GridUI {
  rowClassName = 'row';
  cellClassName = 'cell';

  constructor(
    {
      activeClassName = 'alive',
      inactiveClassName = 'dead'
    } = {}
  ) {
    this.activeClassName = activeClassName
    this.inactiveClassName = inactiveClassName
  }

  createNewCell(rowId, colId, className, rootElement) {
    const newCell = document.createElement('div');
    newCell.classList.add(className);
    newCell.classList.add(this.cellClassName);
    newCell.id = rowId + ' - ' + colId;
    rootElement.appendChild(newCell);
  }



  createGrid(wrapper, grid) {
    for (let i = 0; i < grid.length; i++) {
      const newRow = document.createElement('div')
      newRow.classList.add(this.rowClassName)
      for (let j = 0; j < grid.length; j++) {
        if (!grid[i][j]) {
          this.createNewCell(i, j, this.inactiveClassName, newRow);
        } else {
          this.createNewCell(i, j, this.activeClassName, newRow);
        }
      }
      wrapper.appendChild(newRow);
    }
  }

  increaseGridUI(wrapper, gridSize) {
    const existingRows = wrapper.querySelectorAll('.row');
    existingRows.forEach((existingRow, rowId) => {
      this.createNewCell(rowId, gridSize, this.inactiveClassName, existingRow);
    })

    const newRow = document.createElement('div');
    newRow.classList.add(this.rowClassName);
    for (let i = 0; i <= gridSize; i++) {
      this.createNewCell(gridSize, i, this.inactiveClassName, newRow);
    }
    wrapper.appendChild(newRow);
  }

  decreaseGridUI(wrapper, gridSize) {
    const existingRows = wrapper.querySelectorAll('.row');
    existingRows.forEach((existingRow) => {
      existingRow.lastChild.remove();
    })
    wrapper.lastChild.remove();
  }

  toggleCell(cell) {
    if (cell.classList.value.includes(this.inactiveClassName)) {
      cell.classList.remove(this.inactiveClassName);
      cell.classList.add(this.activeClassName);
    } else if (cell.classList.value.includes(this.activeClassName)) {
      cell.classList.remove(this.activeClassName);
      cell.classList.add(this.inactiveClassName);
    }
  }

  getAllCells() {
    return document.querySelectorAll(`.${this.cellClassName}`);
  }

  getCellId(cell) {
    const [rowId, colId] = cell.id.split(' - ');
    return [rowId, colId];
  }

  getCellClasses(cell) {
    return cell.classList;
  }

  resetCells() {
    const allCells = this.getAllCells();
    allCells.forEach((cell) => {
      cell.classList.remove(this.activeClassName);
      cell.classList.add(this.inactiveClassName);
    })
  }

  disableSizeButtons(gridSize) {
    const increaseBtn = document.querySelector('#increase');
    const decreaseBtn = document.querySelector('#decrease');
    if (gridSize < 3) {
      decreaseBtn.disabled = true;
    } else
      decreaseBtn.disabled = false;
    if (gridSize > 50) {
      increaseBtn.disabled = true;
    } else {
      increaseBtn.disabled = false;
    }
  }

  changeColorOfCells() {
    const newActiveField = document.querySelector('#color-alive');
    const newInactiveField = document.querySelector('#color-dead');
    const newActiveColor = newActiveField.value;
    const newInactiveColor = newInactiveField.value;
    document.documentElement.style.setProperty('--aliveColor', newActiveColor);
    document.documentElement.style.setProperty('--deadColor', newInactiveColor);
  }

  changeActiveButton(isStarted) {
    let startButton = document.querySelector('#start');
    let stopButton = document.querySelector('#stop');
    let startIcon = document.querySelector('#startIcon');
    let stopIcon = document.querySelector('#stopIcon');

    if (!isStarted) {
      startButton.classList.remove('active');
      stopButton.classList.add('active');
      startIcon.classList.remove('active-icon');
      stopIcon.classList.add('active-icon');
    } else {
      startButton.classList.add('active');
      stopButton.classList.remove('active');
      startIcon.classList.add('active-icon');
      stopIcon.classList.remove('active-icon');
    }
  }
}

