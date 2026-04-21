export function reorderArray(list, startIndex, finishIndex) {
  if (startIndex === finishIndex) return list;
  const result = list.slice();
  const [removed] = result.splice(startIndex, 1);
  result.splice(finishIndex, 0, removed);
  return result;
}

export function reorderTasksWithinColumn(tasks, colId, fromTaskId, toTaskId, edge) {
  const colTasks = tasks.filter((t) => t.col === colId);
  const fromIdx = colTasks.findIndex((t) => t.id === fromTaskId);
  const toIdx = colTasks.findIndex((t) => t.id === toTaskId);
  if (fromIdx === -1 || toIdx === -1) return tasks;

  let insertAt = edge === 'reorder-before' ? toIdx : toIdx + 1;
  if (fromIdx < insertAt) insertAt -= 1;
  if (fromIdx === insertAt) return tasks;

  const reorderedCol = reorderArray(colTasks, fromIdx, insertAt);
  return rebuildTasksWithOrderedColumn(tasks, colId, reorderedCol);
}

export function moveTaskBetweenColumns(tasks, fromTaskId, targetColId, targetTaskId, edge) {
  const moving = tasks.find((t) => t.id === fromTaskId);
  if (!moving) return tasks;

  const without = tasks.filter((t) => t.id !== fromTaskId);
  const updated = { ...moving, col: targetColId };
  const targetColTasks = without.filter((t) => t.col === targetColId);

  let insertAt;
  if (targetTaskId == null) {
    insertAt = targetColTasks.length;
  } else {
    const toIdx = targetColTasks.findIndex((t) => t.id === targetTaskId);
    if (toIdx === -1) {
      insertAt = targetColTasks.length;
    } else {
      insertAt = edge === 'reorder-before' ? toIdx : toIdx + 1;
    }
  }

  const nextTargetCol = targetColTasks.slice();
  nextTargetCol.splice(insertAt, 0, updated);
  return rebuildTasksWithOrderedColumn(without, targetColId, nextTargetCol);
}

function rebuildTasksWithOrderedColumn(tasks, colId, orderedColTasks) {
  const result = [];
  let colCursor = 0;
  for (const t of tasks) {
    if (t.col === colId) {
      if (colCursor < orderedColTasks.length) {
        result.push(orderedColTasks[colCursor]);
        colCursor += 1;
      }
    } else {
      result.push(t);
    }
  }
  while (colCursor < orderedColTasks.length) {
    result.push(orderedColTasks[colCursor]);
    colCursor += 1;
  }
  return result;
}

export function reorderColumns(columns, fromColId, toColId, edge) {
  const fromIdx = columns.findIndex((c) => c.id === fromColId);
  const toIdx = columns.findIndex((c) => c.id === toColId);
  if (fromIdx === -1 || toIdx === -1) return columns;

  let insertAt = edge === 'reorder-before' ? toIdx : toIdx + 1;
  if (fromIdx < insertAt) insertAt -= 1;
  if (fromIdx === insertAt) return columns;

  return reorderArray(columns, fromIdx, insertAt);
}
