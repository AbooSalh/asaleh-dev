interface SystemsEntry {
  readonly data: {
    readonly docId: string;
    readonly order: number;
  };
}

export function assertUniqueSystems(entries: readonly SystemsEntry[]): void {
  const docIds = new Map<string, number>();
  const orders = new Map<number, number>();

  entries.forEach((entry, index) => {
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
