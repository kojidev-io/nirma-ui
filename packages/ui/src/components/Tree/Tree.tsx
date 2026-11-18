import React, { useRef } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Tree.module.css";

export interface TreeNode {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  children?: TreeNode[];
}

export interface TreeProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect" | "defaultValue"> {
  data: TreeNode[];
  /** Node yang terbuka (terkontrol) */
  expanded?: string[];
  /** Node yang terbuka di awal (tidak terkontrol) */
  defaultExpanded?: string[];
  onExpandedChange?: (ids: string[]) => void;
  /** Node terpilih (terkontrol) */
  selected?: string | null;
  defaultSelected?: string | null;
  onSelect?: (id: string, node: TreeNode) => void;
}

interface FlatItem {
  id: string;
  hasChildren: boolean;
  disabled: boolean;
}

export const Tree = React.forwardRef<HTMLUListElement, TreeProps>(
  ({ data, expanded, defaultExpanded = [], onExpandedChange, selected, defaultSelected = null, onSelect, className, ...props }, ref) => {
    const [open, setOpen] = useControllable<string[]>(expanded, defaultExpanded, onExpandedChange);
    const [current, setCurrent] = useControllable<string | null>(selected, defaultSelected);
    const rootRef = useRef<HTMLUListElement | null>(null);

    const toggle = (id: string) => setOpen(open.includes(id) ? open.filter((x) => x !== id) : [...open, id]);

    const visible = (): FlatItem[] => {
      const out: FlatItem[] = [];
      const walk = (nodes: TreeNode[]) => {
        for (const n of nodes) {
          out.push({ id: n.id, hasChildren: !!n.children?.length, disabled: !!n.disabled });
          if (n.children?.length && open.includes(n.id)) walk(n.children);
        }
      };
      walk(data);
      return out;
    };

    const focusId = (id: string) => rootRef.current?.querySelector<HTMLElement>(`[data-node-id="${CSS.escape(id)}"]`)?.focus();

    const onKeyDown = (e: React.KeyboardEvent, node: TreeNode) => {
      const items = visible().filter((i) => !i.disabled);
      const idx = items.findIndex((i) => i.id === node.id);
      const hasChildren = !!node.children?.length;
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          if (items[idx + 1]) focusId(items[idx + 1].id);
          break;
        case "ArrowUp":
          e.preventDefault();
          if (items[idx - 1]) focusId(items[idx - 1].id);
          break;
        case "ArrowRight":
          e.preventDefault();
          if (hasChildren) {
            if (!open.includes(node.id)) toggle(node.id);
            else if (node.children![0]) focusId(node.children![0].id);
          }
          break;
        case "ArrowLeft": {
          e.preventDefault();
          if (hasChildren && open.includes(node.id)) toggle(node.id);
          else {
            const parent = findParent(data, node.id);
            if (parent) focusId(parent.id);
          }
          break;
        }
        case "Home":
          e.preventDefault();
          if (items[0]) focusId(items[0].id);
          break;
        case "End":
          e.preventDefault();
          if (items.length) focusId(items[items.length - 1].id);
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          activate(node);
          break;
      }
    };

    const activate = (node: TreeNode) => {
      if (node.disabled) return;
      if (node.children?.length) toggle(node.id);
      setCurrent(node.id);
      onSelect?.(node.id, node);
    };

    const firstFocusable = visible().find((i) => !i.disabled)?.id;
    const tabbable = current && visible().some((i) => i.id === current && !i.disabled) ? current : firstFocusable;

    const renderNodes = (nodes: TreeNode[], level: number): React.ReactNode =>
      nodes.map((node) => {
        const hasChildren = !!node.children?.length;
        const isOpen = hasChildren && open.includes(node.id);
        return (
          <li key={node.id} role="none">
            <div
              role="treeitem"
              data-node-id={node.id}
              aria-level={level}
              aria-expanded={hasChildren ? isOpen : undefined}
              aria-selected={current === node.id}
              aria-disabled={node.disabled || undefined}
              tabIndex={tabbable === node.id ? 0 : -1}
              className={[styles.row, current === node.id && styles.selected, node.disabled && styles.disabled].filter(Boolean).join(" ")}
              style={{ paddingLeft: `${0.5 + (level - 1) * 1.125}rem` }}
              onClick={() => activate(node)}
              onKeyDown={(e) => onKeyDown(e, node)}
            >
              <span className={`${styles.chevron} ${isOpen ? styles.open : ""} ${hasChildren ? "" : styles.hidden}`} aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </span>
              {node.icon && <span className={styles.icon}>{node.icon}</span>}
              <span className={styles.label}>{node.label}</span>
            </div>
            {hasChildren && isOpen && (
              <ul role="group" className={styles.group}>
                {renderNodes(node.children!, level + 1)}
              </ul>
            )}
          </li>
        );
      });

    return (
      <ul
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLUListElement | null>).current = node;
        }}
        role="tree"
        className={[styles.tree, className].filter(Boolean).join(" ")}
        {...props}
      >
        {renderNodes(data, 1)}
      </ul>
    );
  }
);
Tree.displayName = "Tree";

function findParent(nodes: TreeNode[], id: string, parent: TreeNode | null = null): TreeNode | null {
  for (const n of nodes) {
    if (n.id === id) return parent;
    if (n.children) {
      const found = findParent(n.children, id, n);
      if (found) return found;
    }
  }
  return null;
}
