interface SystemsEntry {
  readonly id: string;
  readonly data: {
    readonly docId: string;
    readonly order: number;
    readonly slug?: string;
  };
}

export function getSystemSlug(entry: SystemsEntry): string {
  return entry.data.slug ?? entry.id;
}

export function assertUniqueSystems(entries: readonly SystemsEntry[]): void {
  const docIds = new Map<string, number>();
  const orders = new Map<number, number>();
  const slugs = new Map<string, number>();

  entries.forEach((entry, index) => {
    const slug = getSystemSlug(entry);
    if (slugs.has(slug)) {
      throw new Error(
        `Duplicate systems slug "${slug}" at entries ${slugs.get(slug)! + 1} and ${index + 1}`,
      );
    }
    slugs.set(slug, index);

    const docId = entry.data.docId;
    if (docIds.has(docId)) {
      throw new Error(
        `Duplicate systems docId "${docId}" at entries ${docIds.get(docId)! + 1} and ${index + 1}`,
      );
    }
    docIds.set(docId, index);

    const order = entry.data.order;
    if (orders.has(order)) {
      throw new Error(
        `Duplicate systems order ${order} at entries ${orders.get(order)! + 1} and ${index + 1}`,
      );
    }
    orders.set(order, index);
  });
}
