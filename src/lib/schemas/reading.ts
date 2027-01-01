export const READING_KINDS = ['Book', 'Paper'] as const;
export const READING_STATUSES = ['Read', 'Reading', 'Notes'] as const;

export type ReadingKind = (typeof READING_KINDS)[number];
export type ReadingStatus = (typeof READING_STATUSES)[number];
