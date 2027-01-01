// The guide is plain data, so it can move to a CMS later. src/components/Blocks.tsx draws it.
export type Block =
  | { kind: 'text'; text: string }
  | { kind: 'list'; title?: string; items: string[] }
  /** Term and meaning. */
  | { kind: 'terms'; title?: string; items: [string, string][] }
  /** Numbered, in order. `start` continues an earlier list. */
  | { kind: 'steps'; title?: string; start?: number; items: [string, string?][] }
  /** Things that lead to one another. */
  | { kind: 'chain'; title?: string; items: string[] }
  | { kind: 'table'; title?: string; head: string[]; rows: string[][] }
  | { kind: 'note'; title: string; text: string }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'drawing'; name: 'life-cycle' | 'seasons' | 'reeled-spun' | 'weave' | 'motifs' };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface GuidePage {
  path: string;
  title: string;
  assamese?: string;
  intro: string;
  image?: { src: string; alt: string };
  sections: Section[];
  sources?: string[];
}

export interface SilkPage extends GuidePage {
  image: { src: string; alt: string };
  /** Id used by the shop's filters. */
  shopId: 'muga' | 'pat' | 'eri' | 'tasar' | 'cotton';
  /** For the tiles on the home page. */
  feel: string;
  uses: string;
  occasions: ('wed' | 'formal' | 'cool' | 'day')[];
  facts: [string, string][];
}
