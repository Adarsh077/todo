import { useState, useCallback, useEffect } from "react";
import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { extractInstruction } from "@atlaskit/pragmatic-drag-and-drop-hitbox/list-item";

import { INIT_DATA } from "./constants";
import { mkId } from "./utils";
import {
  reorderTasksWithinColumn,
  moveTaskBetweenColumns,
  reorderColumns,
} from "./utils/dnd";
import { useProjects } from "./hooks/useProjects";

import TabsBar from "./features/projects/TabsBar";
import Column from "./features/board/Column";
import AddColumnButton from "./features/board/AddColumnButton";
import TaskModal from "./features/tasks/TaskModal";
import ConfirmDeleteModal from "./features/tasks/ConfirmDeleteModal";
import AddColumnModal from "./features/projects/AddColumnModal";

export default function App() {
  const [data, setData] = useState(() => {
    try {
      const s = localStorage.getItem("kanban_data");
      return s ? JSON.parse(s) : INIT_DATA;
    } catch {
      return INIT_DATA;
    }
  });

  const [activeProject, setActiveProject] = useState("p1");
  const [modal, setModal] = useState(null);
  const [addToCol, setAddToCol] = useState(null);
  const [showAddColumn, setShowAddColumn] = useState(false);

  const {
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
  } = useProjects(data, setData, activeProject, setActiveProject);

  useEffect(() => {
    localStorage.setItem("kanban_data", JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    return monitorForElements({
      onDrop({ source, location }) {
        const target = location.current.dropTargets[0];
        if (!target) return;
        const sourceType = source.data.type;
        const targetType = target.data.type;

        if (sourceType === "card") {
          const fromTaskId = source.data.taskId;
          if (targetType === "card") {
            const instruction = extractInstruction(target.data);
            if (!instruction) return;
            const targetColId = target.data.colId;
            const targetTaskId = target.data.taskId;
            setData((d) => {
              const projectTasks = d.tasks[activeProject] || [];
              const moving = projectTasks.find((t) => t.id === fromTaskId);
              if (!moving) return d;
              const next =
                moving.col === targetColId
                  ? reorderTasksWithinColumn(projectTasks, targetColId, fromTaskId, targetTaskId, instruction.operation)
                  : moveTaskBetweenColumns(projectTasks, fromTaskId, targetColId, targetTaskId, instruction.operation);
              if (next === projectTasks) return d;
              return { ...d, tasks: { ...d.tasks, [activeProject]: next } };
            });
            return;
          }
          if (targetType === "column-body") {
            const targetColId = target.data.colId;
            setData((d) => {
              const projectTasks = d.tasks[activeProject] || [];
              const moving = projectTasks.find((t) => t.id === fromTaskId);
              if (!moving) return d;
              if (moving.col === targetColId) return d;
              const next = moveTaskBetweenColumns(projectTasks, fromTaskId, targetColId, null, null);
              return { ...d, tasks: { ...d.tasks, [activeProject]: next } };
            });
            return;
          }
          return;
        }

        if (sourceType === "column" && targetType === "column") {
          const instruction = extractInstruction(target.data);
          if (!instruction) return;
          const fromColId = source.data.colId;
          const toColId = target.data.colId;
          setData((d) => {
            const projectCols = d.columns[activeProject] || [];
            const next = reorderColumns(projectCols, fromColId, toColId, instruction.operation);
            if (next === projectCols) return d;
            return { ...d, columns: { ...d.columns, [activeProject]: next } };
          });
        }
      },
    });
  }, [activeProject]);

  const cols = data.columns[activeProject] || [];
  const tasks = data.tasks[activeProject] || [];

  const saveTask = useCallback((form) => {
    if (!form.title.trim()) return;
    setData((d) => {
      const ptasks = [...(d.tasks[activeProject] || [])];
      const existingTask = modal?.task;
      if (existingTask) {
        const i = ptasks.findIndex((t) => t.id === existingTask.id);
        if (i >= 0) ptasks[i] = { ...ptasks[i], ...form };
      } else {
        ptasks.push({ id: mkId(), ...form, col: addToCol || d.columns[activeProject]?.[0]?.id });
      }
      return { ...d, tasks: { ...d.tasks, [activeProject]: ptasks } };
    });
    setModal(null);
    setAddToCol(null);
  }, [activeProject, modal, addToCol]);

  const deleteTask = useCallback((id) => {
    setData((d) => ({
      ...d,
      tasks: {
        ...d.tasks,
        [activeProject]: (d.tasks[activeProject] || []).filter((t) => t.id !== id),
      },
    }));
    setModal(null);
  }, [activeProject]);

  const addColumn = useCallback((name) => {
    const newCol = { id: "c" + mkId(), name, color: "#444" };
    setData((d) => ({
      ...d,
      columns: { ...d.columns, [activeProject]: [...(d.columns[activeProject] || []), newCol] },
    }));
    setShowAddColumn(false);
  }, [activeProject]);

  const handleAddTask = useCallback((colId, title) => {
    setData((d) => {
      const ptasks = [...(d.tasks[activeProject] || [])];
      ptasks.push({ id: mkId(), col: colId, title, priority: "med", assignee: "", due: "" });
      return { ...d, tasks: { ...d.tasks, [activeProject]: ptasks } };
    });
  }, [activeProject]);

  const handleEditTask = useCallback((t) => setModal({ type: "task", task: t }), []);

  const handleRenameCol = useCallback((colId, name) => {
    setData((d) => ({
      ...d,
      columns: {
        ...d.columns,
        [activeProject]: (d.columns[activeProject] || []).map((c) =>
          c.id === colId ? { ...c, name } : c
        ),
      },
    }));
  }, [activeProject]);

  const handleDeleteCol = useCallback((colId) => {
    setData((d) => ({
      ...d,
      columns: {
        ...d.columns,
        [activeProject]: (d.columns[activeProject] || []).filter((c) => c.id !== colId),
      },
      tasks: {
        ...d.tasks,
        [activeProject]: (d.tasks[activeProject] || []).filter((t) => t.col !== colId),
      },
    }));
  }, [activeProject]);

  const handleInlineRenameTask = useCallback((taskId, title) => {
    setData((d) => ({
      ...d,
      tasks: {
        ...d.tasks,
        [activeProject]: (d.tasks[activeProject] || []).map((t) =>
          t.id === taskId ? { ...t, title } : t
        ),
      },
    }));
  }, [activeProject]);

  const handleMarkDone = useCallback((taskId) => {
    setData((d) => ({
      ...d,
      tasks: {
        ...d.tasks,
        [activeProject]: (d.tasks[activeProject] || []).map((t) =>
          t.id === taskId ? { ...t, done: !t.done } : t
        ),
      },
    }));
  }, [activeProject]);

  const handleArchiveTask = useCallback((taskId) => {
    setData((d) => ({
      ...d,
      tasks: {
        ...d.tasks,
        [activeProject]: (d.tasks[activeProject] || []).map((t) =>
          t.id === taskId ? { ...t, archived: !t.archived } : t
        ),
      },
    }));
  }, [activeProject]);

  const handleUpdateTask = useCallback((taskId, fields) => {
    setData((d) => ({
      ...d,
      tasks: {
        ...d.tasks,
        [activeProject]: (d.tasks[activeProject] || []).map((t) =>
          t.id === taskId ? { ...t, ...fields } : t
        ),
      },
    }));
  }, [activeProject]);

  const confirmDeleteProject = data.projects.find((p) => p.id === confirmDelete);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      overflow: "hidden",
      background: "var(--bg)",
      minWidth: 0,
    }}>
      <TabsBar
        projects={data.projects}
        activeProject={activeProject}
        renamingTab={renamingTab}
        onSelect={handleSelectProject}
        onDoubleClick={handleDoubleClickTab}
        onClose={handleCloseTab}
        onAdd={addProjectQuick}
        onDuplicate={duplicateProject}
        onRename={renameProject}
        onRenameEnd={handleRenameEnd}
        onReorder={reorderProjects}
      />

      <div style={{
        flex: 1, overflowX: "auto", overflowY: "hidden",
        padding: "20px 24px", display: "flex", gap: 12, alignItems: "flex-start",
      }}>
        {cols.map((col) => (
          <Column
            key={col.id}
            col={col}
            tasks={tasks.filter((t) => t.col === col.id)}
            onAddTask={handleAddTask}
            onEdit={handleEditTask}
            onRenameCol={handleRenameCol}
            onDeleteCol={handleDeleteCol}
            onInlineRenameTask={handleInlineRenameTask}
            onMarkDone={handleMarkDone}
            onArchive={handleArchiveTask}
            onUpdateTask={handleUpdateTask}
          />
        ))}
        <AddColumnButton onClick={() => setShowAddColumn(true)} />
      </div>

      {modal?.type === "task" && (
        <TaskModal
          task={modal.task}
          columns={cols}
          onSave={saveTask}
          onDelete={deleteTask}
          onClose={() => { setModal(null); setAddToCol(null); }}
        />
      )}
      {confirmDelete && confirmDeleteProject && (
        <ConfirmDeleteModal
          projectName={confirmDeleteProject.name}
          onConfirm={() => { deleteProject(confirmDelete); setConfirmDelete(null); }}
          onClose={() => setConfirmDelete(null)}
        />
      )}
      {showAddColumn && (
        <AddColumnModal
          onConfirm={addColumn}
          onClose={() => setShowAddColumn(false)}
        />
      )}
    </div>
  );
}
