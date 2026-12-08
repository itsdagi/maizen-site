import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/* Pin the workspace root to this project.

   There is an empty, stray /home/dagm/package-lock.json, and Turbopack
   walks up looking for a lockfile to decide the workspace root — so it
   chose /home/dagm and started watching the entire home directory
   (anaconda3, Android Studio, VM images, every nested node_modules).
   That is what pegged the machine: `du` alone needs minutes on that tree,
   and it also broke module resolution — "Can't resolve 'tailwindcss' in
   '/home/dagm'" — so compiles took 144s and Tailwind never built. */
const nextConfig = {
  turbopack: {
    root: dirname(fileURLToPath(import.meta.url)),
  },
};

export default nextConfig;
