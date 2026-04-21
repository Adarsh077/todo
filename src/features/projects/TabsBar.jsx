import { memo } from 'react';
import Tab from './Tab';
import NewTabButton from './NewTabButton';

const TabsBar = memo(function TabsBar({ projects, activeProject, renamingTab, onSelect, onDoubleClick, onClose, onAdd, onRename, onRenameEnd }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-end', gap: 0,
      padding: '0 12px', background: 'var(--bg2)',
      borderBottom: '1px solid var(--border)',
      overflowX: 'auto', flexShrink: 0, height: 38,
      scrollbarWidth: 'none',
    }}>
      {projects.map(p => (
        <Tab
          key={p.id}
          project={p}
          isActive={activeProject === p.id}
          isRenaming={renamingTab === p.id}
          canClose={projects.length > 1}
          onSelect={() => onSelect(p.id)}
          onDoubleClick={() => onDoubleClick(p.id)}
          onClose={e => { e.stopPropagation(); onClose(p.id); }}
          onRename={name => onRename(p.id, name)}
          onRenameEnd={onRenameEnd}
        />
      ))}

      <NewTabButton onClick={onAdd} />
    </div>
  );
});

export default TabsBar;
