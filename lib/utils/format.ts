export const pluralize = (
  count: number,
  singular: string,
  plural = `${singular}s`,
): string => {
  return `${count} ${count === 1 ? singular : plural}`;
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat("en-US").format(value);
};

export const formatBytes = (bytes: number): string => {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const maskValue = (value: string, visible = false): string => {
  return visible ? value : "•".repeat(value.length);
};
