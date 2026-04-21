import { useState, useCallback } from 'react';
import { mkId } from '../utils';
import { COLORS } from '../constants';

export function useProjects(data, setData, activeProject, setActiveProject) {
  const [renamingTab, setRenamingTab] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const addProjectQuick = useCallback(() => {
    const id = 'p' + mkId();
    const newCols = [
      { id: 'c' + mkId(), name: 'Backlog', color: '#444' },
      { id: 'c' + mkId(), name: 'In Progress', color: '#7c9ef5' },
      { id: 'c' + mkId(), name: 'Done', color: '#5cdb95' },
    ];
    setData(d => ({
      ...d,
      projects: [...d.projects, { id, name: 'Untitled', color: COLORS[d.projects.length % COLORS.length] }],
      columns: { ...d.columns, [id]: newCols },
      tasks: { ...d.tasks, [id]: [] },
    }));
    setActiveProject(id);
    setRenamingTab(id);
  }, [setData, setActiveProject]);

  const duplicateProject = useCallback((id) => {
    setData(d => {
      const src = d.projects.find(p => p.id === id);
      if (!src) return d;
      const newId = 'p' + mkId();
      const oldCols = d.columns[id] || [];
      const colMap = {};
      const newCols = oldCols.map(c => {
        const newCid = 'c' + mkId();
        colMap[c.id] = newCid;
        return { ...c, id: newCid };
      });
      const newTasks = (d.tasks[id] || []).map(t => ({
        ...t,
        id: mkId(),
        col: colMap[t.col] || newCols[0]?.id,
      }));
      const insertIdx = d.projects.findIndex(p => p.id === id) + 1;
      const projects = [...d.projects];
      projects.splice(insertIdx, 0, {
        ...src,
        id: newId,
        name: src.name + ' copy',
        color: COLORS[d.projects.length % COLORS.length],
      });
      return {
        ...d,
        projects,
        columns: { ...d.columns, [newId]: newCols },
        tasks: { ...d.tasks, [newId]: newTasks },
      };
    });
  }, [setData]);

  const renameProject = useCallback((id, name) => {
    setData(d => ({
      ...d,
      projects: d.projects.map(p => p.id === id ? { ...p, name: name || 'Untitled' } : p),
    }));
    setRenamingTab(null);
  }, [setData]);

  const deleteProject = useCallback((id) => {
    setData(d => {
      if (d.projects.length <= 1) return d;
      const remaining = d.projects.filter(p => p.id !== id);
      setActiveProject(cur => cur === id ? remaining[0].id : cur);
      const { [id]: _cols, ...columns } = d.columns;
      const { [id]: _tasks, ...tasks } = d.tasks;
      return { ...d, projects: remaining, columns, tasks };
    });
  }, [setData, setActiveProject]);

  const reorderProjects = useCallback((fromId, toId, side) => {
    setData(d => {
      const projects = [...d.projects];
      const fromIdx = projects.findIndex(p => p.id === fromId);
      const toIdx = projects.findIndex(p => p.id === toId);
      if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return d;
      const [moved] = projects.splice(fromIdx, 1);
      const insertIdx = projects.findIndex(p => p.id === toId);
      projects.splice(side === 'left' ? insertIdx : insertIdx + 1, 0, moved);
      return { ...d, projects };
    });
  }, [setData]);

  const handleSelectProject = useCallback((id) => setActiveProject(id), [setActiveProject]);

  const handleDoubleClickTab = useCallback((id) => {
    setActiveProject(id);
    setRenamingTab(id);
  }, [setActiveProject]);

  const handleCloseTab = useCallback((id) => setConfirmDelete(id), []);
  const handleRenameEnd = useCallback(() => setRenamingTab(null), []);

  return {
    renamingTab,
    confirmDelete,
    setConfirmDelete,
    addProjectQuick,
    duplicateProject,
    renameProject,
    deleteProject,
    reorderProjects,
    handleSelectProject,
    handleDoubleClickTab,
    handleCloseTab,
    handleRenameEnd,
  };
}
