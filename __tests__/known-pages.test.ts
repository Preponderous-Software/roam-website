// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { footfallOptions } from '../utils/footfall-options';

describe('known pages', () => {
    it('has no variable route to list; adding one means listing its pages in utils/known-pages.ts', () => {
        expect(footfallOptions.routes.filter((route) => route.includes('['))).toEqual([]);
    });
});
