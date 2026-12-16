/**
 * Lab "chạy được" = có component src/components/labs/Lxx.astro.
 * Đăng ký tự động để nhiều người làm lab song song không phải sửa chung một file.
 */
const modules = import.meta.glob('../components/labs/L[0-9][0-9].astro', { eager: true }) as Record<string, { default: unknown }>;

export const LAB_COMPONENTS: Record<string, unknown> = Object.fromEntries(
  Object.entries(modules).map(([p, m]) => [p.match(/(L\d\d)\.astro$/)![1], m.default]),
);

export const READY_LABS = new Set(Object.keys(LAB_COMPONENTS));
export const isLabReady = (id: string) => READY_LABS.has(id);
