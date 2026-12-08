import { visit } from 'unist-util-visit';

// A link whose text is a YouTube watch/short URL becomes an inline iframe embed.
const YOUTUBE_URL = /^https:\/\/(?:www\.youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})\b/;

export default function remarkYoutubeEmbed() {
  return (tree) => {
    visit(tree, 'link', (node) => {
      if (!YOUTUBE_URL.test(node.url)) return;
      const [child] = node.children;
      if (node.children.length !== 1 || child.type !== 'text' || child.value !== node.url) return;

      const id = YOUTUBE_URL.exec(node.url)[1];
      node.type = 'youtubeEmbed';
      node.children = [];
      node.data = {
        hName: 'iframe',
        hProperties: {
          width: '560',
          height: '315',
          src: `https://www.youtube.com/embed/${id}`,
          frameBorder: '0',
          allow:
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
          referrerPolicy: 'strict-origin-when-cross-origin',
          allowFullScreen: true,
        },
      };
    });
  };
}
