export class MazeUI {
  drawCurrentPath(history, currentPath) {
    history.forEach(([row, col]) => {
      const cell = document.getElementById(`${row} - ${col}`);
      if (cell) {
        cell.classList.add('visited-cell');
        cell.classList.remove('path-cell');
      }
    });

    if (currentPath) {
      currentPath.forEach(([row, col]) => {
        const cell = document.getElementById(`${row} - ${col}`);
        if (cell) {
          cell.classList.remove('visited-cell');
          cell.classList.add('path-cell');
        }
      });
    }
  }

  clearPathAndVisitedCells (allCells) {
    allCells.forEach((cell) => {
      cell.classList.remove('visited-cell');
      cell.classList.remove('path-cell');
    })
  }
}