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
      return { ...d, projects: remaining };
    });
  }, [setData, setActiveProject]);

  const handleSelectProject = useCallback((id) => setActiveProject(id), [setActiveProject]);
  const handleDoubleClickTab = useCallback((id) => setRenamingTab(id), []);
  const handleCloseTab = useCallback((id) => setConfirmDelete(id), []);
  const handleRenameEnd = useCallback(() => setRenamingTab(null), []);

  return {
    renamingTab,
    confirmDelete,
    setConfirmDelete,
    addProjectQuick,
    renameProject,
    deleteProject,
    handleSelectProject,
    handleDoubleClickTab,
    handleCloseTab,
    handleRenameEnd,
  };
}
