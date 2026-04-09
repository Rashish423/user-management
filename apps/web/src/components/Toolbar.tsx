'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useDebounce } from '@/lib/hooks';

interface ToolbarProps {
  onSearch: (query: string) => void;
  onRoleFilter: (role: string) => void;
  onStatusFilter: (status: string) => void;
  onColumnToggle: (column: string, visible: boolean) => void;
  onExport: (format: 'csv' | 'excel' | 'pdf') => void;
  onPrint: () => void;
  onRefresh: () => void;
  visibleColumns?: Record<string, boolean>;
  isLoading?: boolean;
}

const defaultColumns = {
  id: true,
  username: true,
  fullName: true,
  role: true,
  active: true,
  actions: true,
};

const ToolbarComponent: React.FC<ToolbarProps> = ({
  onSearch,
  onRoleFilter,
  onStatusFilter,
  onColumnToggle,
  onExport,
  onPrint,
  onRefresh,
  visibleColumns = defaultColumns,
  isLoading = false,
}) => {
  const [columnMenuOpen, setColumnMenuOpen] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Debounce search input - waits 500ms after user stops typing
  const debouncedSearch = useDebounce(searchInput, 500);

  // Trigger search when debounced value changes
  useEffect(() => {
    onSearch(debouncedSearch);
  }, [debouncedSearch, onSearch]);

  // Keep focus on search input after search completes
  useEffect(() => {
    // Focus input when search is loading or completed
    if (searchInput && searchInputRef.current && !isLoading) {
      // Small delay to ensure DOM is updated
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  }, [isLoading, searchInput]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleColumnToggle = (column: string, visible: boolean) => {
    onColumnToggle(column, visible);
  };

  const closeMenus = (e: MouseEvent) => {
    // Only close if clicking outside the toolbar
    const toolbar = (e.target as HTMLElement).closest('.toolbar');
    if (!toolbar) {
      setColumnMenuOpen(false);
      setExportMenuOpen(false);
    }
  };

  React.useEffect(() => {
    document.addEventListener('click', closeMenus as EventListener);
    return () => {
      document.removeEventListener('click', closeMenus as EventListener);
    };
  }, []);

  return (
    <div className="toolbar">
      <div className="search-input-wrap">
        <i className="fa-solid fa-magnifying-glass search-icon"></i>
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search users..."
          value={searchInput}
          onChange={handleSearchChange}
          disabled={isLoading}
          autoComplete="off"
          spellCheck="false"
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <div className="filter-select-wrap">
          <select
            id="roleFilter"
            onChange={(e) => onRoleFilter(e.target.value)}
            disabled={isLoading}
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="coordinator">Coordinator</option>
            <option value="nurse">Nurse</option>
            <option value="user">User</option>
          </select>
        </div>

        <div className="filter-select-wrap">
          <select
            id="activeFilter"
            onChange={(e) => onStatusFilter(e.target.value)}
            disabled={isLoading}
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="toolbar-icons">
        <div style={{ position: 'relative' }}>
          <button
            className="btn-dropdown"
            title="Select Columns"
            onClick={(e) => {
              e.stopPropagation();
              setColumnMenuOpen(!columnMenuOpen);
              setExportMenuOpen(false);
            }}
            disabled={isLoading}
          >
            <i className="fa-solid fa-columns"></i>
          </button>
          {columnMenuOpen && (
            <div className="dropdown-menu show" onClick={(e) => e.stopPropagation()}>
              {Object.entries(defaultColumns).map(([colKey, _]) => (
                <div
                  key={colKey}
                  className="dropdown-item"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    id={`col-${colKey}`}
                    checked={visibleColumns[colKey as keyof typeof visibleColumns] || false}
                    onChange={(e) => {
                      e.stopPropagation();
                      handleColumnToggle(colKey, e.target.checked);
                    }}
                  />
                  <label
                    htmlFor={`col-${colKey}`}
                    style={{
                      margin: 0,
                      cursor: 'pointer',
                      flex: 1,
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {colKey.charAt(0).toUpperCase() +
                      colKey.slice(1).replace(/([A-Z])/g, ' $1')}
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ position: 'relative' }}>
          <button
            className="btn-dropdown"
            title="Export"
            onClick={(e) => {
              e.stopPropagation();
              setExportMenuOpen(!exportMenuOpen);
              setColumnMenuOpen(false);
            }}
            disabled={isLoading}
          >
            <i className="fa-solid fa-download"></i>
          </button>
          {exportMenuOpen && (
            <div className="dropdown-menu show" onClick={(e) => e.stopPropagation()}>
              <div
                className="dropdown-item"
                onClick={(e) => {
                  e.stopPropagation();
                  onExport('csv');
                  setExportMenuOpen(false);
                }}
              >
                <i className="fa-solid fa-file-csv"></i> CSV
              </div>
              <div
                className="dropdown-item"
                onClick={(e) => {
                  e.stopPropagation();
                  onExport('excel');
                  setExportMenuOpen(false);
                }}
              >
                <i className="fa-solid fa-file-excel"></i> Excel
              </div>
              <div
                className="dropdown-item"
                onClick={(e) => {
                  e.stopPropagation();
                  onExport('pdf');
                  setExportMenuOpen(false);
                }}
              >
                <i className="fa-solid fa-file-pdf"></i> PDF
              </div>
            </div>
          )}
        </div>

        <button
          className="btn-dropdown"
          title="Print"
          onClick={onPrint}
          disabled={isLoading}
        >
          <i className="fa-solid fa-print"></i>
        </button>

        <button
          className="btn-dropdown"
          title="Refresh"
          onClick={onRefresh}
          disabled={isLoading}
        >
          <i className="fa-solid fa-arrows-rotate"></i>
        </button>
      </div>
    </div>
  );
};

// Memoize to prevent unnecessary re-renders
export const Toolbar = React.memo(ToolbarComponent);
