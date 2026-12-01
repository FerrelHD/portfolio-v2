import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  STACK_GRID,
  packStackModules,
  getHiddenBaseStuds,
  getHiddenModuleStuds,
  deriveStackProfile,
  computeGridMetrics,
} from '../src/utils/techStackGrid.ts';
import type { TechModule } from '../src/data/techStack.ts';

const makeMod = (
  id: string,
  studs: 2 | 4,
  category: TechModule['category'] = 'frontend'
): TechModule => ({
  id,
  name: id,
  role: 'Role',
  category,
  tier: 'core',
  studs,
  projects: [],
  tone: 'ink',
});

describe('techStackGrid', () => {
  it('returns empty positioned array and maxRow -1 when equipped is empty', () => {
    const res = packStackModules([]);
    assert.deepEqual(res.positioned, []);
    assert.equal(res.maxRow, -1);
  });

  it('packs three 2-stud modules into row 0 without overlap', () => {
    const mods = [makeMod('a', 2), makeMod('b', 2), makeMod('c', 2)];
    const res = packStackModules(mods);
    assert.equal(res.maxRow, 0);
    assert.deepEqual(
      res.positioned.map((p) => ({ id: p.module.id, row: p.rowIndex, col: p.colIndex })),
      [
        { id: 'a', row: 0, col: 0 },
        { id: 'b', row: 0, col: 2 },
        { id: 'c', row: 0, col: 4 },
      ]
    );
  });

  it('wraps second 4-stud module to row 1 col 0', () => {
    const mods = [makeMod('a', 4), makeMod('b', 4)];
    const res = packStackModules(mods);
    assert.equal(res.maxRow, 1);
    assert.equal(res.positioned[0].rowIndex, 0);
    assert.equal(res.positioned[0].colIndex, 0);
    assert.equal(res.positioned[1].rowIndex, 1);
    assert.equal(res.positioned[1].colIndex, 0);
  });

  it('excludes animating module studs from hidden base and module studs', () => {
    const mods = [makeMod('a', 4), makeMod('b', 2), makeMod('c', 4)];
    const { grid } = packStackModules(mods);
    const animating = { b: true, c: true };

    assert.deepEqual(getHiddenBaseStuds(grid, animating), [0, 1, 2, 3]);
    assert.deepEqual(getHiddenModuleStuds(grid, 0, 0, 4, animating), []);
    assert.deepEqual(getHiddenModuleStuds(grid, 0, 0, 4, {}), [0, 1, 2, 3]);
  });

  it('derives distinct architecture profiles for empty, frontend, fullstack, and ML+3D stacks', () => {
    assert.equal(deriveStackProfile([]).title, 'Awaiting Modules');
    assert.equal(
      deriveStackProfile([makeMod('vue', 4, 'frontend')]).title,
      'Editorial Frontend System'
    );
    assert.equal(
      deriveStackProfile([makeMod('vue', 4, 'frontend'), makeMod('laravel', 4, 'backend')]).title,
      'Full-Stack Web Platform'
    );
    assert.equal(
      deriveStackProfile([
        makeMod('vue', 4, 'frontend'),
        makeMod('laravel', 4, 'backend'),
        makeMod('threejs', 4, 'ml-3d'),
      ]).title,
      'Multidisciplinary 3D & ML Stack'
    );
  });

  it('seats subsequent rows onto lower bevel without floating gap', () => {
    assert.equal(STACK_GRID.ROW_HEIGHT, STACK_GRID.BLOCK_HEIGHT - STACK_GRID.BEVEL_OVERLAP);
    assert.ok(STACK_GRID.ROW_HEIGHT < STACK_GRID.BLOCK_HEIGHT);
  });

  it('uses compact native pixel metrics on laptop or tall stacks without CSS scale', () => {
    const normal = computeGridMetrics(1440, 960, 2);
    const compactLaptop = computeGridMetrics(1366, 768, 7);
    const mobile = computeGridMetrics(375, 812, 3);

    assert.equal(normal.isCompact, false);
    assert.equal(normal.rowHeight, normal.blockHeight - normal.bevelOverlap);

    assert.equal(compactLaptop.isCompact, true);
    assert.equal(compactLaptop.rowHeight, compactLaptop.blockHeight - compactLaptop.bevelOverlap);
    assert.ok(compactLaptop.rowHeight < normal.rowHeight);

    assert.ok(mobile.studWidth < normal.studWidth);
    assert.equal(Number.isInteger(mobile.studWidth), true);
  });

  it('clamps studWidth to containerWidth while preserving a 40px floor', () => {
    const phone320 = computeGridMetrics(320, 640, 2, 288);
    assert.ok(phone320.cols * phone320.studWidth <= 288 - 10);
    assert.ok(phone320.studWidth >= 40);

    const narrowSplit = computeGridMetrics(1024, 768, 2, 340);
    assert.ok(narrowSplit.cols * narrowSplit.studWidth <= 340 - 10);

    const ultraTight = computeGridMetrics(320, 640, 1, 180);
    assert.equal(ultraTight.studWidth, 40);
  });

  it('sets isNarrow and scales pin geometry down when studWidth <= 52', () => {
    const narrow = computeGridMetrics(375, 812, 2, 290);
    const wide = computeGridMetrics(1440, 960, 2);

    assert.equal(narrow.isNarrow, true);
    assert.ok(narrow.studWidth <= 52);
    assert.ok(narrow.pinHeight < wide.pinHeight);

    assert.equal(wide.isNarrow, false);
    assert.equal(wide.pinHeight, 12);
  });

  it('switches tablet stacked layout to compact mode on taller stacks and keeps bevel overlap math', () => {
    const tabletShort = computeGridMetrics(820, 1024, 1);
    const tabletTall = computeGridMetrics(820, 820, 3);

    assert.equal(tabletShort.isCompact, false);
    assert.equal(tabletTall.isCompact, true);
    assert.equal(tabletTall.rowHeight, tabletTall.blockHeight - tabletTall.bevelOverlap);
  });
});
