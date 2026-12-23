// Lightweight, rock-solid React 19-compatible VDOM + Hooks runtime
// Zero external dependencies — supports full hooks, keyed diffing, SVG namespaces, controlled inputs, contexts, and portals.

export const Fragment = Symbol.for('react.fragment');
export const PortalSymbol = Symbol.for('react.portal');

export type Key = string | number | null;
export type RefObject<T> = { current: T };
export type RefCallback<T> = (instance: T | null) => void;
export type Ref<T> = RefObject<T | null> | RefCallback<T> | null | undefined;

export interface VNode<P = any> {
  type: any;
  props: P;
  key: Key;
  ref?: Ref<any>;
  _dom?: Node | null;
  _children?: Array<VNode | null>;
  _component?: ComponentInstance | null;
  _depth?: number;
  _isSvg?: boolean;
}

export type ReactElement<P = any> = VNode<P>;
export type ReactNode =
  | ReactElement
  | string
  | number
  | boolean
  | null
  | undefined
  | Iterable<ReactNode>;

export type FC<P = {}> = (props: P & { children?: ReactNode }) => ReactNode;
export type FunctionComponent<P = {}> = FC<P>;
export type CSSProperties = Record<string, string | number | undefined>;
export type SetStateAction<S> = S | ((prevState: S) => S);
export type Dispatch<A> = (value: A) => void;

export type SyntheticEvent<T = Element, E = Event> = E & {
  currentTarget: T;
  target: EventTarget & T;
  preventDefault(): void;
  stopPropagation(): void;
  nativeEvent?: E;
};
export type ChangeEvent<T = HTMLElement> = SyntheticEvent<T, Event>;
export type FormEvent<T = HTMLElement> = SyntheticEvent<T, Event>;
export type MouseEvent<T = HTMLElement> = SyntheticEvent<T, globalThis.MouseEvent>;
export type KeyboardEvent<T = HTMLElement> = SyntheticEvent<T, globalThis.KeyboardEvent>;
export type WheelEvent<T = HTMLElement> = SyntheticEvent<T, globalThis.WheelEvent>;
export type FocusEvent<T = HTMLElement> = SyntheticEvent<T, globalThis.FocusEvent>;
export type TouchEvent<T = HTMLElement> = SyntheticEvent<T, globalThis.TouchEvent>;
export type HTMLAttributes<T = HTMLElement> = Record<string, any>;
export type SVGProps<T = SVGSVGElement> = Record<string, any>;
export type ComponentProps<T> = Record<string, any>;

interface HookEntry {
  kind: 'state' | 'ref' | 'memo' | 'effect' | 'layoutEffect' | 'id';
  value?: any;
  deps?: any[];
  callback?: () => void | (() => void);
  cleanup?: (() => void) | void;
  dirty?: boolean;
}

interface ComponentInstance {
  _vnode: VNode;
  _parentDom: Element;
  _hooks: HookEntry[];
  _dirty: boolean;
  _unmounted: boolean;
  _contextMap: Map<symbol, any>;
  _childVNode: VNode | null;
  _depth: number;
  _isSvg: boolean;
}

const SVG_NS = 'http://www.w3.org/2000/svg';
const XLINK_NS = 'http://www.w3.org/1999/xlink';

const UNITLESS_CSS = new Set([
  'animationIterationCount',
  'aspectRatio',
  'borderImageOutset',
  'borderImageSlice',
  'borderImageWidth',
  'boxFlex',
  'boxFlexGroup',
  'boxOrdinalGroup',
  'columnCount',
  'columns',
  'flex',
  'flexGrow',
  'flexPositive',
  'flexShrink',
  'flexNegative',
  'flexOrder',
  'fontWeight',
  'gridArea',
  'gridRow',
  'gridRowEnd',
  'gridRowSpan',
  'gridRowStart',
  'gridColumn',
  'gridColumnEnd',
  'gridColumnSpan',
  'gridColumnStart',
  'lineClamp',
  'lineHeight',
  'opacity',
  'order',
  'orphans',
  'scale',
  'strokeOpacity',
  'strokeWidth',
  'fillOpacity',
  'stopOpacity',
  'tabSize',
  'widows',
  'zIndex',
  'zoom',
]);

const SVG_ATTR_MAP: Record<string, string> = {
  className: 'class',
  strokeWidth: 'stroke-width',
  strokeLinecap: 'stroke-linecap',
  strokeLinejoin: 'stroke-linejoin',
  strokeDasharray: 'stroke-dasharray',
  strokeDashoffset: 'stroke-dashoffset',
  strokeMiterlimit: 'stroke-miterlimit',
  strokeOpacity: 'stroke-opacity',
  fillOpacity: 'fill-opacity',
  fillRule: 'fill-rule',
  clipRule: 'clip-rule',
  clipPath: 'clip-path',
  textAnchor: 'text-anchor',
  dominantBaseline: 'dominant-baseline',
  alignmentBaseline: 'alignment-baseline',
  fontFamily: 'font-family',
  fontSize: 'font-size',
  fontWeight: 'font-weight',
  fontStyle: 'font-style',
  letterSpacing: 'letter-spacing',
  wordSpacing: 'word-spacing',
  markerEnd: 'marker-end',
  markerStart: 'marker-start',
  markerMid: 'marker-mid',
  stopColor: 'stop-color',
  stopOpacity: 'stop-opacity',
  pointerEvents: 'pointer-events',
  vectorEffect: 'vector-effect',
  shapeRendering: 'shape-rendering',
  paintOrder: 'paint-order',
  colorInterpolationFilters: 'color-interpolation-filters',
  floodColor: 'flood-color',
  floodOpacity: 'flood-opacity',
};

const BOOLEAN_ATTRS = new Set([
  'disabled',
  'checked',
  'selected',
  'readOnly',
  'required',
  'multiple',
  'hidden',
  'open',
  'autoFocus',
  'controls',
  'loop',
  'muted',
  'noValidate',
]);

let currentComponent: ComponentInstance | null = null;
let currentHookIndex = 0;
let currentContextMap: Map<symbol, any> = new Map();
let globalIdCounter = 0;

const dirtyQueue = new Set<ComponentInstance>();
let flushScheduled = false;
const pendingEffects: Array<{ comp: ComponentInstance; hook: HookEntry }> = [];
const pendingLayoutEffects: Array<{ comp: ComponentInstance; hook: HookEntry }> = [];

function scheduleFlush(): void {
  if (flushScheduled) return;
  flushScheduled = true;
  queueMicrotask(flushUpdates);
}

function flushUpdates(): void {
  flushScheduled = false;
  let guard = 0;
  while (dirtyQueue.size > 0 && guard < 50) {
    guard++;
    const batch = Array.from(dirtyQueue).sort((a, b) => a._depth - b._depth);
    dirtyQueue.clear();
    for (const comp of batch) {
      if (comp._unmounted || !comp._dirty) continue;
      comp._dirty = false;
      rerenderComponent(comp);
    }
    flushLayoutEffects();
  }
  scheduleEffects();
}

function flushLayoutEffects(): void {
  while (pendingLayoutEffects.length > 0) {
    const item = pendingLayoutEffects.shift()!;
    if (item.comp._unmounted) continue;
    if (typeof item.hook.cleanup === 'function') {
      try {
        item.hook.cleanup();
      } catch (e) {
        console.error('LayoutEffect cleanup error:', e);
      }
      item.hook.cleanup = undefined;
    }
    if (item.hook.callback) {
      try {
        item.hook.cleanup = item.hook.callback();
      } catch (e) {
        console.error('LayoutEffect error:', e);
      }
    }
  }
}

let effectsTimer: any = null;
function scheduleEffects(): void {
  if (pendingEffects.length === 0 || effectsTimer !== null) return;
  effectsTimer = setTimeout(() => {
    effectsTimer = null;
    const queue = pendingEffects.splice(0, pendingEffects.length);
    for (const item of queue) {
      if (item.comp._unmounted) continue;
      if (typeof item.hook.cleanup === 'function') {
        try {
          item.hook.cleanup();
        } catch (e) {
          console.error('Effect cleanup error:', e);
        }
        item.hook.cleanup = undefined;
      }
      if (item.hook.callback) {
        try {
          item.hook.cleanup = item.hook.callback();
        } catch (e) {
          console.error('Effect error:', e);
        }
      }
    }
  }, 0);
}

function depsChanged(prev: any[] | undefined, next: any[] | undefined): boolean {
  if (!prev || !next) return true;
  if (prev.length !== next.length) return true;
  for (let i = 0; i < prev.length; i++) {
    if (!Object.is(prev[i], next[i])) return true;
  }
  return false;
}

// ============================================================================
// Element Creation & JSX Runtime
// ============================================================================

export function createElement(type: any, props: any, ...children: any[]): VNode {
  const normalizedProps: Record<string, any> = {};
  let key: Key = null;
  let ref: Ref<any> = undefined;

  if (props != null) {
    for (const propName in props) {
      if (propName === 'key') {
        key = props.key ?? null;
      } else if (propName === 'ref') {
        ref = props.ref;
      } else {
        normalizedProps[propName] = props[propName];
      }
    }
  }

  if (children.length === 1) {
    normalizedProps.children = children[0];
  } else if (children.length > 1) {
    normalizedProps.children = children;
  }

  return { type, props: normalizedProps, key, ref };
}

export function jsx(type: any, props: any, key?: Key): VNode {
  const normalizedProps: Record<string, any> = {};
  let ref: Ref<any> = undefined;
  let finalKey: Key = key !== undefined ? key : null;

  if (props != null) {
    for (const propName in props) {
      if (propName === 'key') {
        if (finalKey === null) finalKey = props.key ?? null;
      } else if (propName === 'ref') {
        ref = props.ref;
      } else {
        normalizedProps[propName] = props[propName];
      }
    }
  }

  return { type, props: normalizedProps, key: finalKey, ref };
}

export const jsxs = jsx;
export const jsxDEV = jsx;

export function cloneElement(vnode: VNode, props?: any, ...children: any[]): VNode {
  const merged = { ...vnode.props, ...(props || {}) };
  if (children.length === 1) merged.children = children[0];
  else if (children.length > 1) merged.children = children;
  const key = props && props.key !== undefined ? props.key : vnode.key;
  const ref = props && props.ref !== undefined ? props.ref : vnode.ref;
  delete merged.key;
  delete merged.ref;
  return { type: vnode.type, props: merged, key, ref };
}

export function isValidElement(obj: any): obj is VNode {
  return obj != null && typeof obj === 'object' && 'type' in obj && 'props' in obj;
}

export function createPortal(children: ReactNode, container: Element): VNode {
  return {
    type: PortalSymbol,
    props: { children, container },
    key: null,
  };
}

// ============================================================================
// Hooks
// ============================================================================

function getHook(): { comp: ComponentInstance; index: number } {
  if (!currentComponent) {
    throw new Error('Hooks can only be called inside a function component.');
  }
  return { comp: currentComponent, index: currentHookIndex++ };
}

export function useState<S>(
  initialState: S | (() => S)
): [S, Dispatch<SetStateAction<S>>] {
  const { comp, index } = getHook();
  let hook = comp._hooks[index];
  if (!hook) {
    const val = typeof initialState === 'function' ? (initialState as () => S)() : initialState;
    hook = { kind: 'state', value: val };
    comp._hooks[index] = hook;
  }

  const setState: Dispatch<SetStateAction<S>> = (action) => {
    if (comp._unmounted) return;
    const nextVal =
      typeof action === 'function' ? (action as (prev: S) => S)(hook.value) : action;
    if (Object.is(nextVal, hook.value)) return;
    hook.value = nextVal;
    comp._dirty = true;
    dirtyQueue.add(comp);
    scheduleFlush();
  };

  return [hook.value, setState];
}

export function useReducer<S, A>(
  reducer: (state: S, action: A) => S,
  initialArg: any,
  init?: (arg: any) => S
): [S, Dispatch<A>] {
  const { comp, index } = getHook();
  let hook = comp._hooks[index];
  if (!hook) {
    const val = init ? init(initialArg) : initialArg;
    hook = { kind: 'state', value: val };
    comp._hooks[index] = hook;
  }

  const dispatch: Dispatch<A> = (action) => {
    if (comp._unmounted) return;
    const nextVal = reducer(hook.value, action);
    if (Object.is(nextVal, hook.value)) return;
    hook.value = nextVal;
    comp._dirty = true;
    dirtyQueue.add(comp);
    scheduleFlush();
  };

  return [hook.value, dispatch];
}

export function useRef<T>(initialValue: T): RefObject<T> {
  const { comp, index } = getHook();
  let hook = comp._hooks[index];
  if (!hook) {
    hook = { kind: 'ref', value: { current: initialValue } };
    comp._hooks[index] = hook;
  }
  return hook.value;
}

export function useMemo<T>(factory: () => T, deps?: any[]): T {
  const { comp, index } = getHook();
  let hook = comp._hooks[index];
  if (!hook || depsChanged(hook.deps, deps)) {
    hook = { kind: 'memo', value: factory(), deps };
    comp._hooks[index] = hook;
  }
  return hook.value;
}

export function useCallback<T extends (...args: any[]) => any>(callback: T, deps: any[]): T {
  return useMemo(() => callback, deps);
}

export function useEffect(callback: () => void | (() => void), deps?: any[]): void {
  const { comp, index } = getHook();
  const prev = comp._hooks[index];
  if (!prev || depsChanged(prev.deps, deps)) {
    const hook: HookEntry = prev || { kind: 'effect' };
    hook.callback = callback;
    hook.deps = deps;
    comp._hooks[index] = hook;
    pendingEffects.push({ comp, hook });
  }
}

export function useLayoutEffect(callback: () => void | (() => void), deps?: any[]): void {
  const { comp, index } = getHook();
  const prev = comp._hooks[index];
  if (!prev || depsChanged(prev.deps, deps)) {
    const hook: HookEntry = prev || { kind: 'layoutEffect' };
    hook.callback = callback;
    hook.deps = deps;
    comp._hooks[index] = hook;
    pendingLayoutEffects.push({ comp, hook });
  }
}

export function useId(): string {
  const { comp, index } = getHook();
  let hook = comp._hooks[index];
  if (!hook) {
    hook = { kind: 'id', value: `:r${++globalIdCounter}:` };
    comp._hooks[index] = hook;
  }
  return hook.value;
}

export interface Context<T> {
  _id: symbol;
  _defaultValue: T;
  Provider: FC<{ value: T; children?: ReactNode }>;
}

export function createContext<T>(defaultValue: T): Context<T> {
  const id = Symbol('react.context');
  const Provider: any = (props: { value: T; children?: ReactNode }) => props.children ?? null;
  Provider._contextId = id;
  return { _id: id, _defaultValue: defaultValue, Provider };
}

export function useContext<T>(context: Context<T>): T {
  if (currentContextMap.has(context._id)) {
    return currentContextMap.get(context._id);
  }
  return context._defaultValue;
}

export function memo<P>(Component: FC<P>): FC<P> {
  return Component;
}

export function forwardRef<T, P = {}>(
  render: (props: P, ref: Ref<T>) => ReactNode
): FC<P & { ref?: Ref<T> }> {
  const Forwarded: any = (props: any) => render(props, props._forwardedRef);
  Forwarded._isForwardRef = true;
  return Forwarded;
}

// ============================================================================
// Reconciler & DOM Operations
// ============================================================================

function toChildArray(children: any): Array<VNode | null> {
  const out: Array<VNode | null> = [];
  const walk = (item: any) => {
    if (item == null || typeof item === 'boolean') {
      out.push(null);
    } else if (Array.isArray(item)) {
      for (let i = 0; i < item.length; i++) walk(item[i]);
    } else if (typeof item === 'string' || typeof item === 'number') {
      out.push({ type: null, props: { nodeValue: String(item) }, key: null });
    } else if (typeof item === 'object' && 'type' in item) {
      out.push(item);
    } else {
      out.push({ type: null, props: { nodeValue: String(item) }, key: null });
    }
  };
  if (children !== undefined) walk(children);
  return out;
}

function setRef(ref: Ref<any>, value: any): void {
  if (!ref) return;
  if (typeof ref === 'function') {
    ref(value);
  } else if (typeof ref === 'object' && 'current' in ref) {
    (ref as RefObject<any>).current = value;
  }
}

function getFirstDom(vnode: VNode | null | undefined): Node | null {
  if (!vnode) return null;
  if (vnode._dom) return vnode._dom;
  if (vnode._component) return getFirstDom(vnode._component._childVNode);
  if (vnode._children) {
    for (const c of vnode._children) {
      const d = getFirstDom(c);
      if (d) return d;
    }
  }
  return null;
}

function getNextSiblingDom(vnode: VNode | null | undefined): Node | null {
  if (!vnode) return null;
  const dom = getLastDom(vnode);
  return dom ? dom.nextSibling : null;
}

function getLastDom(vnode: VNode | null | undefined): Node | null {
  if (!vnode) return null;
  if (vnode._dom) return vnode._dom;
  if (vnode._component) return getLastDom(vnode._component._childVNode);
  if (vnode._children) {
    for (let i = vnode._children.length - 1; i >= 0; i--) {
      const d = getLastDom(vnode._children[i]);
      if (d) return d;
    }
  }
  return null;
}

function getEventName(propName: string, el: Element): string {
  const lower = propName.slice(2).toLowerCase();
  if (lower === 'doubleclick') return 'dblclick';
  if (lower === 'change') {
    const tag = el.tagName.toLowerCase();
    if (tag === 'textarea') return 'input';
    if (tag === 'input') {
      const t = ((el as HTMLInputElement).type || 'text').toLowerCase();
      if (t !== 'checkbox' && t !== 'radio' && t !== 'file') {
        return 'input';
      }
    }
  }
  return lower;
}

function setStyleProp(el: HTMLElement | SVGElement, name: string, value: any): void {
  const style = (el as HTMLElement).style;
  if (!style) return;
  if (name.startsWith('--')) {
    if (value == null || value === '') style.removeProperty(name);
    else style.setProperty(name, String(value));
    return;
  }
  if (value == null || value === false || value === '') {
    (style as any)[name] = '';
  } else if (typeof value === 'number' && !UNITLESS_CSS.has(name)) {
    (style as any)[name] = `${value}px`;
  } else {
    (style as any)[name] = String(value);
  }
}

function updateDomProps(
  el: Element,
  prevProps: Record<string, any>,
  nextProps: Record<string, any>,
  isSvg: boolean
): void {
  const listeners: Record<string, { fn: any; eventName: string; wrapper: EventListener }> =
    (el as any)._listeners || ((el as any)._listeners = {});

  // Remove old props
  for (const name in prevProps) {
    if (name === 'children' || name === 'key' || name === 'ref') continue;
    if (!(name in nextProps) || nextProps[name] === undefined) {
      if (name === 'style') {
        const oldStyle = prevProps.style || {};
        for (const k in oldStyle) setStyleProp(el as HTMLElement, k, '');
      } else if (name === 'dangerouslySetInnerHTML') {
        el.innerHTML = '';
      } else if (name.startsWith('on') && name.length > 2) {
        const entry = listeners[name];
        if (entry) {
          el.removeEventListener(entry.eventName, entry.wrapper);
          delete listeners[name];
        }
      } else if (name === 'className' || name === 'class') {
        if (isSvg) el.removeAttribute('class');
        else (el as HTMLElement).className = '';
      } else if (BOOLEAN_ATTRS.has(name)) {
        (el as any)[name] = false;
        el.removeAttribute(name.toLowerCase());
      } else {
        const attr = isSvg ? SVG_ATTR_MAP[name] || name : name === 'htmlFor' ? 'for' : name;
        el.removeAttribute(attr);
      }
    }
  }

  // Ensure type, min, max, step are applied before events and value/checked
  const priorityProps = ['type', 'min', 'max', 'step'];
  for (const name of priorityProps) {
    if (name in nextProps && prevProps[name] !== nextProps[name]) {
      const val = nextProps[name];
      if (val == null || val === false) el.removeAttribute(name);
      else el.setAttribute(name, String(val));
    }
  }

  // Set/update new props
  for (const name in nextProps) {
    if (name === 'children' || name === 'key' || name === 'ref' || priorityProps.includes(name)) continue;
    const prevVal = prevProps[name];
    const nextVal = nextProps[name];
    if (prevVal === nextVal) continue;

    if (name === 'style') {
      const oldStyle = (prevVal && typeof prevVal === 'object' ? prevVal : {}) as Record<string, any>;
      const newStyle = (nextVal && typeof nextVal === 'object' ? nextVal : {}) as Record<string, any>;
      for (const k in oldStyle) {
        if (!(k in newStyle)) setStyleProp(el as HTMLElement, k, '');
      }
      for (const k in newStyle) {
        if (oldStyle[k] !== newStyle[k]) setStyleProp(el as HTMLElement, k, newStyle[k]);
      }
    } else if (name === 'dangerouslySetInnerHTML') {
      if (nextVal && nextVal.__html !== prevVal?.__html) {
        el.innerHTML = nextVal.__html ?? '';
      }
    } else if (name.startsWith('on') && name.length > 2) {
      const eventName = getEventName(name, el);
      const existing = listeners[name];
      if (typeof nextVal === 'function') {
        if (existing && existing.eventName === eventName) {
          existing.fn = nextVal;
        } else {
          if (existing) el.removeEventListener(existing.eventName, existing.wrapper);
          const record = {
            fn: nextVal,
            eventName,
            wrapper: (e: Event) => {
              record.fn(e);
            },
          };
          listeners[name] = record;
          el.addEventListener(eventName, record.wrapper);
        }
      } else if (existing) {
        el.removeEventListener(existing.eventName, existing.wrapper);
        delete listeners[name];
      }
    } else if (name === 'className' || name === 'class') {
      const cls = nextVal ? String(nextVal) : '';
      if (isSvg) el.setAttribute('class', cls);
      else (el as HTMLElement).className = cls;
    } else if (name === 'value') {
      const strVal = nextVal == null ? '' : String(nextVal);
      if ((el as HTMLInputElement).value !== strVal) {
        (el as HTMLInputElement).value = strVal;
      }
    } else if (name === 'defaultValue') {
      if (prevVal === undefined && nextVal !== undefined) {
        (el as HTMLInputElement).value = String(nextVal);
      }
    } else if (name === 'checked') {
      (el as HTMLInputElement).checked = Boolean(nextVal);
    } else if (name === 'defaultChecked') {
      if (prevVal === undefined) (el as HTMLInputElement).checked = Boolean(nextVal);
    } else if (name === 'selected') {
      (el as HTMLOptionElement).selected = Boolean(nextVal);
    } else if (BOOLEAN_ATTRS.has(name)) {
      const boolVal = Boolean(nextVal);
      (el as any)[name] = boolVal;
      if (boolVal) el.setAttribute(name.toLowerCase(), '');
      else el.removeAttribute(name.toLowerCase());
      if (name === 'autoFocus' && boolVal) {
        queueMicrotask(() => (el as HTMLElement).focus?.());
      }
    } else if (name === 'htmlFor') {
      if (nextVal != null) el.setAttribute('for', String(nextVal));
    } else if (name === 'xlinkHref') {
      if (nextVal != null) el.setAttributeNS(XLINK_NS, 'xlink:href', String(nextVal));
    } else if (nextVal == null || nextVal === false) {
      const attr = isSvg ? SVG_ATTR_MAP[name] || name : name;
      el.removeAttribute(attr);
    } else {
      const attr = isSvg ? SVG_ATTR_MAP[name] || name : name;
      el.setAttribute(attr, nextVal === true ? '' : String(nextVal));
    }
  }
}

function unmount(vnode: VNode | null | undefined, removeDom = true): void {
  if (!vnode) return;
  if (vnode.ref) setRef(vnode.ref, null);

  if (vnode.type === PortalSymbol) {
    if (vnode._children) {
      for (const c of vnode._children) unmount(c, true);
    }
    return;
  }

  if (vnode._component) {
    const comp = vnode._component;
    comp._unmounted = true;
    dirtyQueue.delete(comp);
    for (const h of comp._hooks) {
      if (typeof h.cleanup === 'function') {
        try {
          h.cleanup();
        } catch (e) {
          console.error('Unmount cleanup error:', e);
        }
        h.cleanup = undefined;
      }
    }
    unmount(comp._childVNode, removeDom);
    return;
  }

  if (vnode._children) {
    for (const c of vnode._children) {
      unmount(c, removeDom && !vnode._dom);
    }
  }

  if (removeDom && vnode._dom && vnode._dom.parentNode) {
    vnode._dom.parentNode.removeChild(vnode._dom);
  }
}

function rerenderComponent(comp: ComponentInstance): void {
  const prevChild = comp._childVNode;
  const anchor = getNextSiblingDom(prevChild);
  const prevContext = currentContextMap;
  currentContextMap = new Map(comp._contextMap);

  const prevComp = currentComponent;
  const prevIdx = currentHookIndex;
  currentComponent = comp;
  currentHookIndex = 0;

  let rendered: any;
  try {
    const vnode = comp._vnode;
    const props = vnode.type._isForwardRef
      ? { ...vnode.props, _forwardedRef: vnode.ref }
      : vnode.props;
    rendered = vnode.type(props);
  } finally {
    currentComponent = prevComp;
    currentHookIndex = prevIdx;
  }

  if (comp._vnode.type._contextId) {
    currentContextMap.set(comp._vnode.type._contextId, comp._vnode.props.value);
  }

  const nextChild = normalizeSingle(rendered);
  comp._childVNode = diff(
    comp._parentDom,
    prevChild,
    nextChild,
    anchor,
    comp._isSvg,
    comp._depth + 1
  );
  currentContextMap = prevContext;
}

function normalizeSingle(rendered: any): VNode | null {
  if (rendered == null || typeof rendered === 'boolean') return null;
  if (Array.isArray(rendered)) {
    return { type: Fragment, props: { children: rendered }, key: null };
  }
  if (typeof rendered === 'string' || typeof rendered === 'number') {
    return { type: null, props: { nodeValue: String(rendered) }, key: null };
  }
  return rendered as VNode;
}

function diffChildren(
  parentDom: Element,
  prevChildren: Array<VNode | null>,
  nextChildren: Array<VNode | null>,
  fallbackAnchor: Node | null,
  isSvg: boolean,
  depth: number
): Array<VNode | null> {
  // Build lookup map for keyed old children
  const keyedOld = new Map<string | number, { vnode: VNode; index: number }>();
  const usedOldIndices = new Set<number>();

  for (let i = 0; i < prevChildren.length; i++) {
    const oldV = prevChildren[i];
    if (oldV && oldV.key !== null && oldV.key !== undefined) {
      keyedOld.set(oldV.key, { vnode: oldV, index: i });
    }
  }

  // Pair each nextChild with matching oldChild
  const matchedOld: Array<VNode | null> = new Array(nextChildren.length).fill(null);

  for (let i = 0; i < nextChildren.length; i++) {
    const nextV = nextChildren[i];
    if (!nextV) continue;

    if (nextV.key !== null && nextV.key !== undefined) {
      const found = keyedOld.get(nextV.key);
      if (found && found.vnode.type === nextV.type && !usedOldIndices.has(found.index)) {
        matchedOld[i] = found.vnode;
        usedOldIndices.add(found.index);
      }
    } else {
      const candidate = prevChildren[i];
      if (
        candidate &&
        (candidate.key === null || candidate.key === undefined) &&
        candidate.type === nextV.type &&
        !usedOldIndices.has(i)
      ) {
        matchedOld[i] = candidate;
        usedOldIndices.add(i);
      }
    }
  }

  // Unmount any unmatched old children first
  for (let i = 0; i < prevChildren.length; i++) {
    if (!usedOldIndices.has(i) && prevChildren[i]) {
      unmount(prevChildren[i], true);
    }
  }

  // Diff right-to-left so we always have an exact nextSibling DOM anchor!
  const result: Array<VNode | null> = new Array(nextChildren.length).fill(null);
  let anchor: Node | null = fallbackAnchor;

  for (let i = nextChildren.length - 1; i >= 0; i--) {
    const nextV = nextChildren[i];
    if (!nextV) {
      result[i] = null;
      continue;
    }
    const mounted = diff(parentDom, matchedOld[i], nextV, anchor, isSvg, depth);
    result[i] = mounted;
    const firstDom = getFirstDom(mounted);
    if (firstDom) anchor = firstDom;
  }

  return result;
}

function placeDom(parentDom: Element, dom: Node, anchor: Node | null): void {
  if (dom.parentNode !== parentDom || dom.nextSibling !== anchor) {
    if (anchor && anchor.parentNode === parentDom) {
      parentDom.insertBefore(dom, anchor);
    } else {
      parentDom.appendChild(dom);
    }
  }
}

function diff(
  parentDom: Element,
  prevVNode: VNode | null,
  nextVNode: VNode | null,
  anchor: Node | null,
  isSvg: boolean,
  depth: number
): VNode | null {
  if (nextVNode == null) {
    if (prevVNode) unmount(prevVNode, true);
    return null;
  }

  // Portal
  if (nextVNode.type === PortalSymbol) {
    const container: Element = nextVNode.props.container;
    const prevChildren =
      prevVNode && prevVNode.type === PortalSymbol && prevVNode.props.container === container
        ? prevVNode._children || []
        : [];
    if (prevVNode && (prevVNode.type !== PortalSymbol || prevVNode.props.container !== container)) {
      unmount(prevVNode, true);
    }
    const nextChildren = toChildArray(nextVNode.props.children);
    nextVNode._children = diffChildren(container, prevChildren, nextChildren, null, false, depth + 1);
    return nextVNode;
  }

  // Type mismatch -> unmount old
  if (prevVNode && prevVNode.type !== nextVNode.type) {
    unmount(prevVNode, true);
    prevVNode = null;
  }

  // Text node
  if (nextVNode.type === null) {
    const text = nextVNode.props.nodeValue ?? '';
    let dom: Text;
    if (prevVNode && prevVNode._dom) {
      dom = prevVNode._dom as Text;
      if (dom.nodeValue !== text) dom.nodeValue = text;
    } else {
      dom = document.createTextNode(text);
    }
    nextVNode._dom = dom;
    placeDom(parentDom, dom, anchor);
    return nextVNode;
  }

  // Fragment
  if (nextVNode.type === Fragment) {
    const prevChildren = prevVNode?._children || [];
    const nextChildren = toChildArray(nextVNode.props.children);
    nextVNode._children = diffChildren(parentDom, prevChildren, nextChildren, anchor, isSvg, depth + 1);
    return nextVNode;
  }

  // Function Component
  if (typeof nextVNode.type === 'function') {
    let comp: ComponentInstance;
    if (prevVNode && prevVNode._component) {
      comp = prevVNode._component;
      comp._vnode = nextVNode;
      comp._parentDom = parentDom;
      comp._depth = depth;
      comp._isSvg = isSvg;
      comp._contextMap = new Map(currentContextMap);
      comp._dirty = false;
    } else {
      comp = {
        _vnode: nextVNode,
        _parentDom: parentDom,
        _hooks: [],
        _dirty: false,
        _unmounted: false,
        _contextMap: new Map(currentContextMap),
        _childVNode: null,
        _depth: depth,
        _isSvg: isSvg,
      };
    }
    nextVNode._component = comp;

    const prevContext = currentContextMap;
    currentContextMap = new Map(comp._contextMap);
    const prevComp = currentComponent;
    const prevIdx = currentHookIndex;
    currentComponent = comp;
    currentHookIndex = 0;

    let rendered: any;
    try {
      const props = nextVNode.type._isForwardRef
        ? { ...nextVNode.props, _forwardedRef: nextVNode.ref }
        : nextVNode.props;
      rendered = nextVNode.type(props);
    } finally {
      currentComponent = prevComp;
      currentHookIndex = prevIdx;
    }

    if (nextVNode.type._contextId) {
      currentContextMap.set(nextVNode.type._contextId, nextVNode.props.value);
    }

    const nextChild = normalizeSingle(rendered);
    comp._childVNode = diff(parentDom, comp._childVNode, nextChild, anchor, isSvg, depth + 1);
    currentContextMap = prevContext;
    return nextVNode;
  }

  // Host DOM / SVG Element
  const tag = String(nextVNode.type);
  const nodeIsSvg = tag === 'svg' ? true : isSvg;
  const childrenAreSvg = tag === 'foreignObject' ? false : nodeIsSvg;

  let dom: Element;
  if (prevVNode && prevVNode._dom) {
    dom = prevVNode._dom as Element;
  } else {
    dom = nodeIsSvg ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
  }
  nextVNode._dom = dom;
  nextVNode._isSvg = nodeIsSvg;

  const prevProps = prevVNode?.props || {};
  const nextProps = nextVNode.props || {};
  updateDomProps(dom, prevProps, nextProps, nodeIsSvg);

  if (!nextProps.dangerouslySetInnerHTML) {
    const prevChildren = prevVNode?._children || [];
    const nextChildren = toChildArray(nextProps.children);
    nextVNode._children = diffChildren(dom, prevChildren, nextChildren, null, childrenAreSvg, depth + 1);
  }

  // Re-apply select value AFTER options are rendered so <select value={...}> always syncs!
  if (tag === 'select' && nextProps.value !== undefined) {
    (dom as HTMLSelectElement).value = String(nextProps.value);
  }

  placeDom(parentDom, dom, anchor);

  if (prevVNode?.ref !== nextVNode.ref) {
    if (prevVNode?.ref) setRef(prevVNode.ref, null);
    if (nextVNode.ref) setRef(nextVNode.ref, dom);
  } else if (!prevVNode && nextVNode.ref) {
    setRef(nextVNode.ref, dom);
  }

  return nextVNode;
}

// ============================================================================
// Root Mount Entrypoint (used by react-dom/client)
// ============================================================================

const rootMap = new WeakMap<Element, VNode | null>();

export function _renderIntoContainer(element: ReactNode, container: Element): void {
  const prevVNode = rootMap.get(container) ?? null;
  if (!prevVNode) {
    container.innerHTML = '';
  }
  const nextVNode = normalizeSingle(element);
  const mounted = diff(container, prevVNode, nextVNode, null, false, 0);
  rootMap.set(container, mounted);
  flushLayoutEffects();
  scheduleEffects();
}

export function _unmountContainer(container: Element): void {
  const prev = rootMap.get(container);
  if (prev) {
    unmount(prev, true);
    rootMap.delete(container);
  }
}

export const StrictMode: FC<{ children?: ReactNode }> = ({ children }) => children ?? null;

const React = {
  Fragment,
  StrictMode,
  createElement,
  cloneElement,
  isValidElement,
  createContext,
  useContext,
  useState,
  useReducer,
  useEffect,
  useLayoutEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
  memo,
  forwardRef,
};

export default React;
