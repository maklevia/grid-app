import {GridLogic} from "../../logic/gridLogic.js";


export class MazeLogic {
  constructor() {
    this.grid = new GridLogic({size: 10, inactiveClassName: 'wall', activeClassName: ''});
    this.frontier = [[0, 0]];
    this.visitedNodes = new Set();
    this.history = [];
    this.parentMap = new Map([["0,0", null]]);
    this.isFinished = false;
    this.currentPath = [];
  }

  getCurrentPath() {
    return this.currentPath
  }

  getHistory() {
    return this.history;
  }

  resetMaze() {
    this.frontier = [[0, 0]];
    this.visitedNodes = new Set();
    this.history = [];
    this.parentMap = new Map([["0,0", null]]);
    this.isFinished = false;
    this.currentPath = [];
  }

   reconstructPath(nodeKey) {
    const path = [];
    let currentKey = nodeKey;

    while (currentKey !== null) {
      const coordinates = currentKey.split(',').map(Number);
      path.push(coordinates);
      currentKey = this.parentMap.get(currentKey);
    }

    return path.reverse();
  }

   getNextNode () {
    return []
  }

   solveStep() {
    if (this.frontier.length === 0 || this.isFinished) {
      this.isFinished = true;
      return;
    }

    const [row, col] = this.getNextNode();
    const nodeKey = `${row},${col}`;

    if (this.visitedNodes.has(nodeKey)) {
      return this.solveStep();
    }

    this.visitedNodes.add(nodeKey);
    this.history.push([row, col]);
    this.currentPath = this.reconstructPath(nodeKey);

    const gridSizeLimit = this.grid.gridSize - 1;

    if (row === gridSizeLimit && col === gridSizeLimit) {
      this.frontier = [];
      this.isFinished = true;
      return;
    }

    const movementDirections = [
      [-1, 0], // Top (Row - 1)
      [0, 1],  // Right (Col + 1)
      [1, 0],  // Bottom (Row + 1)
      [0, -1]  // Left (Col - 1)
    ];

    for (const [rowOffset, columnOffset] of movementDirections) {
      const neighborRow = row + rowOffset;
      const neighborColumn = col + columnOffset;
      const neighborKey = `${neighborRow},${neighborColumn}`;

      const isWithinBounds =
        neighborRow >= 0 && neighborRow <= gridSizeLimit &&
        neighborColumn >= 0 && neighborColumn <= gridSizeLimit;

      if (
        isWithinBounds &&
        !this.grid.getCellValue(neighborRow, neighborColumn) &&
        !this.visitedNodes.has(neighborKey) &&
        !this.frontier.some(node => node[0] === neighborRow && node[1] === neighborColumn)
      ) {
        this.frontier.push([neighborRow, neighborColumn]);
        this.parentMap.set(neighborKey, nodeKey);
      }
    }
  }
}


export class BFSLogic extends MazeLogic {
  getNextNode () {
    return this.frontier.shift();
  }
}

export class DFSLogic extends MazeLogic {
  getNextNode () {
    return this.frontier.pop();
  }
}