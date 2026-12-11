export interface IdentifiedItem {
  readonly id: string;
}

export interface ItemGroup<T extends IdentifiedItem> {
  readonly title: string;
  readonly items: readonly T[];
}

export interface FoundItem<T extends IdentifiedItem> {
  readonly group: ItemGroup<T>;
  readonly item: T;
}

/** Finds an annex item and its group by id; throws so a chart never links to a missing scan. */
export function findEvidence<T extends IdentifiedItem>(groups: readonly ItemGroup<T>[], id: string): FoundItem<T> {
  for (const group of groups) {
    const item = group.items.find((candidate) => candidate.id === id);
    if (item) return { group, item };
  }
  throw new Error(`Unknown evidence id "${id}"`);
}

/** Text that names an annex item on its own, outside its group: "Group, caption". */
export function evidenceLabel<T extends IdentifiedItem & { readonly caption: string }>(found: FoundItem<T>): string {
  return `${found.group.title}, ${found.item.caption}`;
}
