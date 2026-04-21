import { memo } from 'react';
import Tab from './Tab';
import NewTabButton from './NewTabButton';

const TabsBar = memo(function TabsBar({
  projects, activeProject, renamingTab,
  onSelect, onDoubleClick, onClose, onAdd, onDuplicate, onRename, onRenameEnd, onReorder,
}) {
  return (
    <div className="tabs-bar">
      {projects.map(p => (
        <Tab
          key={p.id}
          project={p}
          isActive={activeProject === p.id}
          isRenaming={renamingTab === p.id}
          canClose={projects.length > 1}
          onSelect={() => onSelect(p.id)}
          onDoubleClick={() => onDoubleClick(p.id)}
          onClose={e => { e.stopPropagation?.(); onClose(p.id); }}
          onRename={name => onRename(p.id, name)}
          onRenameEnd={onRenameEnd}
          onDuplicate={() => onDuplicate(p.id)}
          onDragDrop={onReorder}
        />
      ))}

      <NewTabButton onClick={onAdd} />
    </div>
  );
});

export default TabsBar;
