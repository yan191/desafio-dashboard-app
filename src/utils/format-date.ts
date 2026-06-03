export function formatDate(
    value: string,
    locale = "pt-BR",
  ) {
    return new Date(value)
      .toLocaleDateString(locale);
  }