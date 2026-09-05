const PATTERN = [
  { col: 1, row: 2 }, { col: 2, row: 2 }, { col: 3, row: 1 }, { col: 4, row: 2 },
  { col: 5, row: 2 }, { col: 6, row: 2 }, { col: 3, row: 3 }, { col: 5, row: 3 },
];
const BLOCK_ROWS = 3;

export function initPartnersGrid(root: HTMLElement) {
  const mq = window.matchMedia('(min-width: 768px)');

  const layout = () => {
    root.querySelectorAll<HTMLElement>('.grid_partners').forEach((grid) => {
      grid.querySelectorAll<HTMLElement>(':scope > .partner_item').forEach((el, index) => {
        if (!mq.matches) {
          el.style.removeProperty('grid-column');
          el.style.removeProperty('grid-row');
          return;
        }
        const slot = PATTERN[index % PATTERN.length];
        const rowOffset = Math.floor(index / PATTERN.length) * BLOCK_ROWS;
        el.style.gridColumn = String(slot.col);
        el.style.gridRow = String(slot.row + rowOffset);
      });
    });
  };

  layout();
  mq.addEventListener('change', layout);
  return () => mq.removeEventListener('change', layout);
}