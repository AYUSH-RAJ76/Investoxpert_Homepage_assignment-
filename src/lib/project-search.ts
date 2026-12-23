export interface ProjectSearch {
  city?: string;
  query?: string;
  type?: string;
  mode?: string;
}

export function projectSearchUrl(search: ProjectSearch) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    if (value?.trim()) params.set(key, value.trim());
  }
  return `/?${params.toString()}#featured-projects`;
}
