/** Native pattern so browsers reject obviously wrong numbers even without JavaScript. */
export const PHONE_PATTERN = String.raw`[\d\s+\-]{10,16}`;
