export class GridLogic {
  grid = [];

  constructor(
    {
      size = 10,
    } = {}
  ) {
    for (let i = 0; i < size; i++) {
      let row = []
      for (let j = 0; j < size; j++) {
        row.push(false);
      }
      this.grid.push(row);
    }
  }

  getCellValue(rowIndex, colIndex) {
    return this.grid[rowIndex][colIndex];
  }

  updateGrid(grid) {
    this.grid = grid;
  }

  get gridSize() {
    return this.grid.length;
  }

  setCellValue(rowIndex, colIndex, value) {
    if (typeof value !== 'boolean') {
      throw new Error('Value must be a boolean!');
    }
    this.grid[rowIndex][colIndex] = value;
  }

  toggleCellValue(rowIndex, colIndex) {
    this.grid[rowIndex][colIndex] = !this.grid[rowIndex][colIndex];
  }

  recreateGridWithValue(value = false) {
    let newGrid = [];
    for (let i = 0; i < this.gridSize; i++) {
      let row = [];
      for (let j = 0; j < this.gridSize; j++) {
        row.push(value);
      }
      newGrid.push(row);
    }
    this.grid = newGrid;
  }

  increaseGrid() {
    let newRow = [];
    for (let i = 0; i < this.gridSize; i++) {
      newRow.push(false);
      this.grid[i].push(false);
    }
    newRow.push(false);
    this.grid.push(newRow);
  }

  decreaseGrid() {
    this.grid.pop();
    for (let i = 0; i < this.gridSize; i++) {
      this.grid[i].pop();
    }
  }

  randomizeGrid(randomCoefficient) {
    for (let i = 0; i < this.gridSize; i++) {
      for (let j = 0; j < this.gridSize; j++) {
        this.grid[i][j] = Math.random() < randomCoefficient;
      }
    }
  }

  get copyOfGrid() {
    return (structuredClone(this.grid));
  }

  copyGridToClipboard() {
    const gridCopyString = JSON.stringify(this.grid);
    navigator.clipboard.writeText(gridCopyString)
    .then(() => alert("GridLogic copied to clipboard!"))
    .catch(err => console.error("Could not copy:", err));
  }
}
