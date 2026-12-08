import { visit } from 'unist-util-visit';

// `![alt|WIDTHxHEIGHT](src)` sets the rendered image's width and max-height.
// An optional `, P%` scales both values.
const IMG_SIZED_RE = /\|(\d+)x(\d+)(?:.*?(\d+)%)?/;

export default function remarkImageSizing() {
  return (tree) => {
    visit(tree, 'image', (node) => {
      const match = IMG_SIZED_RE.exec(node.alt ?? '');
      if (!match) return;

      const [, width, height, percent] = match;
      const scale = percent ? Number(percent) / 100 : 1;
      node.alt = node.alt.slice(0, match.index);
      node.data = {
        hProperties: {
          style: `width: ${Number(width) * scale}px; max-height: ${Number(height) * scale}px;`,
        },
      };
    });
  };
}
