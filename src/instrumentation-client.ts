/**
 * Runtime polyfills for older phones.
 *
 * Next.js compiles syntax down to the `browserslist` targets in package.json,
 * but it never polyfills APIs — a bundle that calls `Array.prototype.at` or
 * `Object.groupBy` simply throws on a device that lacks them, and the page
 * stays frozen: no menu, no accordion, no rotating hero. This file runs before
 * the application's client code, so those methods exist by the time React
 * mounts.
 *
 * Everything is installed only when missing, so current browsers pay nothing
 * beyond a property check.
 */

type ArrayLikeWithAt = {
  at?: unknown;
  findLast?: unknown;
  findLastIndex?: unknown;
};

const arrayProto = Array.prototype as unknown as ArrayLikeWithAt;

if (typeof arrayProto.at !== "function") {
  Object.defineProperty(arrayProto, "at", {
    configurable: true,
    writable: true,
    value: function at(this: unknown[], index: number) {
      const length = this.length;
      const offset = Math.trunc(index) || 0;
      const resolved = offset < 0 ? length + offset : offset;
      return resolved < 0 || resolved >= length ? undefined : this[resolved];
    },
  });
}

if (typeof arrayProto.findLast !== "function") {
  Object.defineProperty(arrayProto, "findLast", {
    configurable: true,
    writable: true,
    value: function findLast<T>(
      this: T[],
      predicate: (value: T, index: number, list: T[]) => unknown,
      thisArg?: unknown,
    ) {
      for (let index = this.length - 1; index >= 0; index -= 1) {
        const value = this[index] as T;
        if (predicate.call(thisArg, value, index, this)) return value;
      }
      return undefined;
    },
  });
}

if (typeof arrayProto.findLastIndex !== "function") {
  Object.defineProperty(arrayProto, "findLastIndex", {
    configurable: true,
    writable: true,
    value: function findLastIndex<T>(
      this: T[],
      predicate: (value: T, index: number, list: T[]) => unknown,
      thisArg?: unknown,
    ) {
      for (let index = this.length - 1; index >= 0; index -= 1) {
        if (predicate.call(thisArg, this[index] as T, index, this)) return index;
      }
      return -1;
    },
  });
}

const stringProto = String.prototype as unknown as { replaceAll?: unknown };

if (typeof stringProto.replaceAll !== "function") {
  Object.defineProperty(stringProto, "replaceAll", {
    configurable: true,
    writable: true,
    value: function replaceAll(
      this: string,
      search: string | RegExp,
      replacement: string,
    ) {
      if (search instanceof RegExp) {
        if (!search.global) {
          throw new TypeError("replaceAll must be called with a global RegExp");
        }
        return this.replace(search, replacement);
      }
      return this.split(String(search)).join(replacement);
    },
  });
}

const objectConstructor = Object as unknown as {
  hasOwn?: unknown;
  groupBy?: unknown;
};

if (typeof objectConstructor.hasOwn !== "function") {
  Object.defineProperty(Object, "hasOwn", {
    configurable: true,
    writable: true,
    value: function hasOwn(target: object, key: PropertyKey) {
      return Object.prototype.hasOwnProperty.call(target, key);
    },
  });
}

const groupBy = <T>(
  items: Iterable<T>,
  keyOf: (item: T, index: number) => PropertyKey,
): Record<PropertyKey, T[]> => {
  const groups: Record<PropertyKey, T[]> = Object.create(null) as Record<
    PropertyKey,
    T[]
  >;
  let index = 0;
  for (const item of items) {
    const key = keyOf(item, index);
    (groups[key] ??= []).push(item);
    index += 1;
  }
  return groups;
};

const objectCtor = Object as unknown as { groupBy?: unknown };
if (typeof objectCtor.groupBy !== "function") {
  Object.defineProperty(Object, "groupBy", {
    configurable: true,
    writable: true,
    value: (items: Iterable<unknown>, keyOf: (item: never) => PropertyKey) =>
      groupBy(items, keyOf as (item: unknown) => PropertyKey),
  });
}

const mapConstructor = Map as unknown as { groupBy?: unknown };
if (typeof mapConstructor.groupBy !== "function") {
  Object.defineProperty(Map, "groupBy", {
    configurable: true,
    writable: true,
    value: <T>(items: Iterable<T>, keyOf: (item: T, index: number) => unknown) => {
      const groups = new Map<unknown, T[]>();
      let index = 0;
      for (const item of items) {
        const key = keyOf(item, index);
        const bucket = groups.get(key);
        if (bucket) bucket.push(item);
        else groups.set(key, [item]);
        index += 1;
      }
      return groups;
    },
  });
}

if (typeof globalThis.structuredClone !== "function") {
  const clone = (value: unknown): unknown => {
    if (value === null || typeof value !== "object") return value;
    if (Array.isArray(value)) return value.map(clone);
    if (value instanceof Date) return new Date(value.getTime());
    if (value instanceof Map) {
      const result = new Map();
      value.forEach((entry, key) => result.set(clone(key), clone(entry)));
      return result;
    }
    if (value instanceof Set) {
      const result = new Set();
      value.forEach((entry) => result.add(clone(entry)));
      return result;
    }
    const result: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>)) {
      result[key] = clone((value as Record<string, unknown>)[key]);
    }
    return result;
  };

  Object.defineProperty(globalThis, "structuredClone", {
    configurable: true,
    writable: true,
    value: clone,
  });
}

export {};
