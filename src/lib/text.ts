/** Ainda é marcador a preencher? (vazio ou com colchetes) */
export const isFilled = (value: string | undefined | null): value is string =>
  !!value && value.trim() !== "" && !/\[[^\]]*\]/.test(value);
