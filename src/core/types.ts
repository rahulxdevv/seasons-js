import type { Feature } from "../seasons/catalog";
export type Cleanup = () => void;

export type TargetInput =
  | string
  | Element
  | ArrayLike<Element>
  | Array<string | Element>
  | null
  | undefined;

export interface SeasonTargets extends Partial<Record<Feature, TargetInput>> {
  landscape?: TargetInput;
  // Unified / Winter effect slots
  snowCap?: TargetInput;
  lights?: TargetInput;
  scene?: TargetInput;
  icicles?: TargetInput;
  frost?: TargetInput;
  frozen?: TargetInput;
  santaHat?: TargetInput;
  sparkles?: TargetInput;
  edgeNature?: TargetInput;
  // Spring semantic aliases
  petalCap?: TargetInput;
  vines?: TargetInput;
  blossoms?: TargetInput;
  dewy?: TargetInput;
  flowerCrown?: TargetInput;
  // Summer semantic aliases
  waveCap?: TargetInput;
  bunting?: TargetInput;
  sunGlow?: TargetInput;
  sunny?: TargetInput;
  sunHat?: TargetInput;
  // Autumn semantic aliases
  leafCap?: TargetInput;
  leafGarland?: TargetInput;
  warmth?: TargetInput;
  amber?: TargetInput;
  pumpkin?: TargetInput;
  // Halloween semantic aliases
  gooCap?: TargetInput;
  spiders?: TargetInput;
  cobwebs?: TargetInput;
  webs?: TargetInput;
  spooky?: TargetInput;
  witchHat?: TargetInput;
  // Christmas semantic aliases
  candyCap?: TargetInput;
  ornaments?: TargetInput;
  holly?: TargetInput;
  festive?: TargetInput;
  // Rainy semantic aliases
  rippleCap?: TargetInput;
  raindrops?: TargetInput;
  mist?: TargetInput;
  wet?: TargetInput;
  umbrella?: TargetInput;
  // Shared extra effects (all seasons)
  crystal?: TargetInput;
  borderGlow?: TargetInput;
  ribbon?: TargetInput;
  [effect: string]: TargetInput;
}

export interface SeasonsOptions {
  /** Season plugin name to mount (defaults to `"winter"`). */
  season?: string;
  /** Winter cap rendering. Existing configurations keep the classic snow. */
  snowCapStyle?: "classic" | "drift";
  /** CSS selectors or DOM elements mapped to effect names. */
  targets?: SeasonTargets;
  /** Enable the optional fixed ambient particle canvas overlay (snowfall/petals/sun motes/leaves/bats/rain; defaults to `false`). */
  snowfall?: boolean;
  /** Alias for `snowfall` that reads naturally across all seasons. */
  particles?: boolean;
  /** Enable interactive seasonal pointer particle trail overlay (defaults to `false`). */
  cursorTrail?: boolean;
  /** Custom label for `ribbon` corner badge decorations. */
  ribbonText?: string;
  /** Colors cycled across string light bulbs. */
  lightColors?: string[];
  /** Base z-index for injected decorations (defaults to `10`). */
  zIndex?: number;
  /** Seed for deterministic procedural decoration layout (defaults to `42`). */
  seed?: number | string;
  /** Whether to also scan `[data-seasons]` attributes (defaults to `true`). */
  useDataAttributes?: boolean;
  /** Optional root container for selector/data-attribute queries (defaults to `document`). */
  root?: ParentNode;
  /** Extra options passed through to custom season plugins. */
  [key: string]: any;
}

export interface NormalizedOptions {
  season: string;
  targets: SeasonTargets;
  snowfall: boolean;
  lightColors: string[];
  zIndex: number;
  seed: number;
  useDataAttributes: boolean;
  root?: ParentNode;
  raw: SeasonsOptions;
}

export interface MountContext {
  doc: Document;
  win: Window;
  root: ParentNode;
  reducedMotion: boolean;
  /** Inject (or reuse) the single scoped `.sns-` stylesheet. */
  injectStyles(css: string): Cleanup;
  /** Register a cleanup callback executed on `stop()`. */
  addCleanup(fn: Cleanup): void;
  /** Resolve a target input into unique Elements. */
  resolveTargets(input: TargetInput): Element[];
  /** Read all elements with matching `data-seasons` effect token. */
  getDataAttributeTargets(token: string): Element[];
  /** Ensure a host element establishes a positioning context; restored on cleanup. */
  ensurePositioned(el: Element): Cleanup;
  /** Subscribe to an element's size changes via ResizeObserver (with fallback). */
  observeResize(el: Element, cb: (rect: DOMRectReadOnly) => void): Cleanup;
  /** Create a deterministic PRNG seeded from the instance seed + optional salt. */
  createRng(salt?: string | number): () => number;
}

export interface Season {
  name: string;
  mount(ctx: MountContext, options: NormalizedOptions): Cleanup;
}

export interface SeasonsInstance {
  readonly season: string;
  readonly active: boolean;
  stop(): void;
}
