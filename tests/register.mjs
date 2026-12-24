/* Lets node:test load the TypeScript sources: resolves "@/..." and extensionless imports to .ts files. */
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const src = new URL('../src/', import.meta.url);

registerHooks({
  resolve(specifier, context, next) {
    const local = specifier.startsWith('@/') ? new URL(specifier.slice(2), src) : specifier.startsWith('.') && context.parentURL ? new URL(specifier, context.parentURL) : null;
    if (local) {
      const path = fileURLToPath(local);
      if (!existsSync(path) && existsSync(`${path}.ts`)) return next(pathToFileURL(`${path}.ts`).href, context);
    }
    return next(specifier, context);
  },
});
