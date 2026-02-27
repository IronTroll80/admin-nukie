'use client'

import { useState, useMemo, ReactNode } from 'react';
import styles from './table.module.css';
import { MdSearch } from 'react-icons/md';

export type ColumnType = 'text-light' | 'text-dark' | 'status' | 'custom';

export type TableColumn<T> = {
  key: keyof T;
  header: string;
  type?: ColumnType;
  sortable?: boolean;
  render?: (value: any, row: T) => ReactNode;
  visible?: boolean;
  statusColors?: { bg: string; text: string }; // for status columns
};

type AdvancedTableProps<T extends { id: string | number }> = {
  columns: TableColumn<T>[];
  data: T[];
  selectable?: boolean;
  customCheckbox?: (checked: boolean, onChange: () => void) => ReactNode;
  rowActions?: (row: T) => ReactNode;
  onSelectionChange?: (selectedRows: T[]) => void;

  // Props for text/content
  title?: string;
  searchPlaceholder?: string;
  actionLabels?: string[];
  sortTabs?: string[]; 
};

export default function AdvancedTable<T extends { id: string | number }>({
  columns,
  data,
  selectable = true,
  customCheckbox,
  rowActions,
  onSelectionChange,
  title = 'Table',
  searchPlaceholder = 'Search...',
  actionLabels = ['Suspend', 'Delete', 'Filter', 'Export'],
  sortTabs = ['All', 'Expected', 'Inside Now', 'Checked Out'],
}: AdvancedTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedRows, setSelectedRows] = useState<Set<T['id']>>(new Set());
  const [showActions, setShowActions] = useState(false);

  const handleSort = (key: keyof T) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === 'number' && typeof bVal === 'number')
        return sortAsc ? aVal - bVal : bVal - aVal;
      return sortAsc
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [data, sortKey, sortAsc]);

  const toggleRow = (id: T['id']) => {
    const newSet = new Set(selectedRows);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedRows(newSet);
    onSelectionChange?.(data.filter((row) => newSet.has(row.id)));
  };

  const toggleAll = () => {
    if (selectedRows.size === data.length) {
      setSelectedRows(new Set());
      onSelectionChange?.([]);
    } else {
      const allIds = new Set(data.map((row) => row.id));
      setSelectedRows(allIds);
      onSelectionChange?.(data);
    }
  };

  return (
    <div className={styles.content}>
      <div className={styles.contentTop}>
        <h3>{title}</h3>

        <div className={styles.rightSection}>
          <section className={styles.searchContainer}>
            <input type='search' placeholder={searchPlaceholder} />
            <span><MdSearch /></span>
          </section>

          <div className={`${styles.actions} ${showActions ? styles.mobileShow : ''}`}>
            {actionLabels.map((label, i) => (
              <p key={i}>{label}</p>
            ))}
          </div>

          <button
            className={styles.moreBtn}
            onClick={() => setShowActions(!showActions)}
          >
            ⋮
          </button>
        </div>
      </div>

      <div className={styles.contentSort}>
        {sortTabs.map((tab, i) => (
          <p key={i}>{tab}</p>
        ))}
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              {selectable && (
                <th>
                  {customCheckbox
                    ? customCheckbox(selectedRows.size === data.length, toggleAll)
                    : <input type="checkbox" checked={selectedRows.size === data.length} onChange={toggleAll} />}
                </th>
              )}
              {columns.filter(c => c.visible ?? true).map((col) => (
                <th
                  key={String(col.key)}
                  className={col.sortable ? styles.sortable : ''}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  {col.header}
                  {sortKey === col.key && (
                    <span className={styles.sortIndicator}>{sortAsc ? '↑' : '↓'}</span>
                  )}
                </th>
              ))}
              {rowActions && <th>⋮</th>}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row) => (
              <tr key={row.id} className={selectedRows.has(row.id) ? styles.selected : ''}>
                {selectable && (
                  <td>
                    {customCheckbox
                      ? customCheckbox(selectedRows.has(row.id), () => toggleRow(row.id))
                      : <input type="checkbox" checked={selectedRows.has(row.id)} onChange={() => toggleRow(row.id)} />}
                  </td>
                )}
                {columns.filter(c => c.visible ?? true).map((col) => {
                  const value = row[col.key];
                  if (col.type === 'status') {
                    const colors = col.statusColors ?? { bg: '#d4f5d4', text: '#196619' };
                    return (
                      <td key={String(col.key)}>
                        <span
                          className={styles.statusBadge}
                          style={{ backgroundColor: colors.bg, color: colors.text }}
                        >
                          {value as React.ReactNode}
                        </span>
                      </td>
                    );
                  }
                  return (
                    <td
                      key={String(col.key)}
                      className={
                        col.type === 'text-light' ? styles.textLight :
                        col.type === 'text-dark' ? styles.textDark :
                        ''
                      }
                    >
                      {col.render ? col.render(value, row) : (value as React.ReactNode)}
                    </td>
                  );
                })}
                {rowActions && <td>{rowActions(row)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        {selectable && (
          <div className={styles.footer}>
            {selectedRows.size} selected
          </div>
        )}
      </div>
    </div>
  );
}