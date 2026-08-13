export function paginate<T>(
  rows: T[],
  page = 1,
  pageSize = 10,
): {
  data: T[];
  meta: { page: number; pageSize: number; total: number; totalPages: number };
} {
  const total = rows.length;
  const start = (page - 1) * pageSize;
  return {
    data: rows.slice(start, start + pageSize),
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  };
}

export function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function sortByKey<T>(
  rows: T[],
  key: keyof T,
  order: "asc" | "desc" = "asc",
): T[] {
  return [...rows].sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (av === bv) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    const cmp = av > bv ? 1 : -1;
    return order === "asc" ? cmp : -cmp;
  });
}
