import { ArtworkContext, LOUVRE_CONTEXT } from './contextLouvre';
import { ORSAY_CONTEXT } from './contextOrsay';
import { POMPIDOU_CONTEXT } from './contextPompidou';

export type { ArtworkContext };

export const ARTWORK_CONTEXTS: Record<string, ArtworkContext> = {
  ...LOUVRE_CONTEXT,
  ...ORSAY_CONTEXT,
  ...POMPIDOU_CONTEXT,
};
