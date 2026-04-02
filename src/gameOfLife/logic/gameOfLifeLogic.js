import {GridLogic} from "../../logic/gridLogic.js";

export class GameOfLifeLogic {
  constructor() {
    this.grid = new GridLogic({});
  }
  checkConditionForCell(row, col) {
    let aliveNeighborsCounter = 0;
    for (let colIndex = -1; colIndex < 2; colIndex++) {
      for (let rowIndex = -1; rowIndex < 2; rowIndex++) {
        if (rowIndex === 0 && colIndex === 0) {
          continue;
        }
        if ((row + rowIndex < 0) || (row + rowIndex > this.grid.gridSize - 1)) {
          continue;
        }
        if ((col + colIndex < 0) || (col + colIndex > this.grid.gridSize - 1)) {
          continue;
        }
        if (this.grid.getCellValue(row + rowIndex, col + colIndex) === true) {
          aliveNeighborsCounter++;
        }
      }
    }

    if (this.grid.getCellValue(row, col) === false) {
      if (aliveNeighborsCounter === 3) {
        return true;
      }

      return false;
    } else {
      if (aliveNeighborsCounter < 2) {
        return false;
      }
      if (aliveNeighborsCounter > 3) {
        return false;
      }
      return true;
    }
  }

  iterate() {
    const copyGrid = this.grid.copyOfGrid;
    for (let rowIndex = 0; rowIndex < this.grid.gridSize; rowIndex++) {
      for (let colIndex = 0; colIndex < this.grid.grid[rowIndex].length; colIndex++) {
        copyGrid[rowIndex][colIndex] = this.checkConditionForCell(rowIndex, colIndex);
      }
    }
    this.grid.updateGrid(copyGrid);
  }
}
