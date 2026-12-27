// My key for adding and deleting posts. It lives only in .env.development.local
// on my computer, so the published site never has it.
export const adminHeaders = () => ({
  Authorization: `Bearer ${import.meta.env.DEV ? import.meta.env.VITE_BLOG_ADMIN_KEY ?? "" : ""}`,
});
