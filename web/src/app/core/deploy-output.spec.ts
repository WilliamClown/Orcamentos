import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Regressão: o host de publish espera página em `/`.
 * Com o default do Angular (`dist/.../browser`), o deploy 404.
 * Mantemos `outputPath.browser` vazio para o `index.html` sair em `dist/`.
 */
describe('deploy outputPath (regressão publish /)', () => {
  it('places browser files at the dist root, not under browser/', () => {
    const angularJson = JSON.parse(
      readFileSync(resolve(process.cwd(), 'angular.json'), 'utf8'),
    ) as {
      projects: {
        web: {
          architect: {
            build: {
              options: {
                outputPath?: { base?: string; browser?: string };
                baseHref?: string;
              };
            };
          };
        };
      };
    };

    const { outputPath, baseHref } = angularJson.projects.web.architect.build.options;

    expect(outputPath?.base).toBe('dist');
    expect(outputPath?.browser).toBe('');
    expect(baseHref).toBe('/');
  });
});
