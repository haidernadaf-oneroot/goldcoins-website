/**
 * Wraps every Markdown/MDX <table> in a scrollable container.
 *
 * Why this exists: a wide table has a min-content width that nothing can shrink.
 * Left alone it widens the whole document, which on a phone shows up as the
 * entire page sliding sideways — the header, the hero, everything. Wrapping the
 * table (rather than setting `display:block` on the table itself) keeps the
 * table semantics intact for screen readers, which `display:block` destroys.
 *
 * tabindex="0" makes the scroll area reachable by keyboard, and role/aria-label
 * stop that focusable div from being an unlabelled stop in the tab order.
 */
import { visit } from 'unist-util-visit';

export default function rehypeScrollableTables() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'table' || !parent || index === null) return;
      if (parent.type === 'element' && parent.properties?.className?.includes?.('table-scroll')) return;

      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: {
          className: ['table-scroll'],
          tabIndex: 0,
          role: 'region',
          'aria-label': 'Table, scrollable sideways',
        },
        children: [node],
      };
    });
  };
}
