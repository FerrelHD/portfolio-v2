import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ISC_BEATS,
  STORY_CONTENT,
  STORY_META,
  iscClamp,
  iscCover,
  iscCoverNorm,
  iscDamp,
  iscEaseInOut,
  iscEaseOut,
  iscLerp,
  iscParallaxOffset,
  iscPointerFadeBeforeFlood,
  iscSpan,
  iscTyped,
} from '../src/utils/storyComicMath.ts';

describe('storyComicMath', () => {
  it('clamps, spans, and interpolates deterministically', () => {
    assert.equal(iscClamp(-0.5), 0);
    assert.equal(iscClamp(1.8), 1);
    assert.equal(iscClamp(5, 2, 10), 5);

    assert.equal(iscSpan(0.1, 0.2, 0.6), 0);
    assert.equal(iscSpan(0.7, 0.2, 0.6), 1);
    assert.ok(Math.abs(iscSpan(0.4, 0.2, 0.6) - 0.5) < 1e-9);

    assert.equal(iscLerp(10, 20, 0.25), 12.5);
    assert.equal(iscEaseOut(0), 0);
    assert.equal(iscEaseOut(1), 1);
    assert.equal(iscEaseInOut(0), 0);
    assert.equal(iscEaseInOut(0.5), 0.5);
    assert.equal(iscEaseInOut(1), 1);
  });

  it('computes positive damping and bounded character counts', () => {
    const d1 = iscDamp(0.016, 0.18);
    const d2 = iscDamp(0.032, 0.18);
    assert.ok(d1 > 0 && d1 < 1);
    assert.ok(d2 > d1 && d2 < 1);

    assert.equal(iscTyped(40, -1), 0);
    assert.equal(iscTyped(40, 0.5), 20);
    assert.equal(iscTyped(40, 2), 40);
  });

  it('keeps iscCover covering the frame across landscape and portrait viewports', () => {
    const cases = [
      { iw: STORY_META.WALK.w, ih: STORY_META.WALK.h, fw: 1080, fh: 720, z: 1.0, fx: 0.55, fy: 0.7 },
      { iw: STORY_META.WALK.w, ih: STORY_META.WALK.h, fw: 343, fh: 446, z: 1.3, fx: 0.55, fy: 0.7 },
      { iw: STORY_META.FACE.w, ih: STORY_META.FACE.h, fw: 540, fh: 750, z: 2.1, fx: 0.6, fy: 0.34 },
      { iw: STORY_META.STEPS.w, ih: STORY_META.STEPS.h, fw: 1080, fh: 720, z: 2.6, fx: 0.489, fy: 0.44 },
    ];

    for (const c of cases) {
      const box = iscCover(c.iw, c.ih, c.fw, c.fh, c.z, c.fx, c.fy);
      assert.ok(box.w >= c.fw - 1e-6, 'covered width >= frame width');
      assert.ok(box.h >= c.fh - 1e-6, 'covered height >= frame height');
      assert.ok(box.x <= 1e-6 && box.x >= c.fw - box.w - 1e-6, 'x stays clamped to cover bounds');
      assert.ok(box.y <= 1e-6 && box.y >= c.fh - box.h - 1e-6, 'y stays clamped to cover bounds');
      assert.ok(box.x + box.w >= c.fw - 1e-6);
      assert.ok(box.y + box.h >= c.fh - 1e-6);
    }

    const zoomedOut = iscCover(1536, 1024, 900, 600, 1.0, 0.5, 0.5);
    const zoomedIn = iscCover(1536, 1024, 900, 600, 2.0, 0.5, 0.5);
    assert.ok(zoomedIn.w > zoomedOut.w && zoomedIn.h > zoomedOut.h);
  });

  it('maintains valid ordered scroll beat intervals and ten aligned captions', () => {
    const scalarBeats = [
      ISC_BEATS.pullBack,
      ISC_BEATS.handIn,
      ISC_BEATS.faceIn,
      ISC_BEATS.aOut,
      ISC_BEATS.faceGrow,
      ISC_BEATS.bOut,
      ISC_BEATS.dIn,
      ISC_BEATS.dDrift,
      ISC_BEATS.dOut,
      ISC_BEATS.eIn,
      ISC_BEATS.ePush,
      ISC_BEATS.eOut,
      ISC_BEATS.cIn,
      ISC_BEATS.moonRise,
      ISC_BEATS.bootIn,
      ISC_BEATS.push,
      ISC_BEATS.flood,
      ISC_BEATS.outro,
    ];

    for (const [a, b] of scalarBeats) {
      assert.ok(a >= 0 && a < b && b <= 1, `Invalid beat [${a}, ${b}]`);
    }

    assert.equal(ISC_BEATS.cap.length, 10);
    for (const [a, b] of ISC_BEATS.cap) {
      assert.ok(a >= 0 && a < b && b <= 1, `Invalid caption beat [${a}, ${b}]`);
    }

    assert.equal(STORY_CONTENT.captions.length, 10);
    for (const cap of STORY_CONTENT.captions) {
      assert.ok(cap.trim().length > 10);
    }
  });

  it('bounds parallax offsets and damps final-panel pointer parallax before flood', () => {
    assert.equal(iscParallaxOffset(5, 24), 24);
    assert.equal(iscParallaxOffset(-5, 24), -24);
    assert.equal(iscParallaxOffset(0.5, 20, 0.5), 5);
    assert.equal(iscParallaxOffset(0.8, 20, 0), 0);

    const fadeStart = ISC_BEATS.flood[0] - 0.06;
    assert.equal(iscPointerFadeBeforeFlood(0.5), 1);
    assert.equal(iscPointerFadeBeforeFlood(fadeStart), 1);
    const mid = iscPointerFadeBeforeFlood((fadeStart + ISC_BEATS.flood[0]) / 2);
    assert.ok(mid > 0 && mid < 1);
    assert.ok(Math.abs(mid - 0.5) < 1e-6);
    assert.equal(iscPointerFadeBeforeFlood(ISC_BEATS.flood[0]), 0);
    assert.equal(iscPointerFadeBeforeFlood(0.99), 0);
  });

  it('keeps iscCoverNorm mapped UV corners inside [0, 1] for WebGL sampling', () => {
    const cases = [
      { iw: STORY_META.WALK.w, ih: STORY_META.WALK.h, fw: 1080, fh: 720, z: 1.08, fx: 0.55, fy: 0.7 },
      { iw: STORY_META.WALK.w, ih: STORY_META.WALK.h, fw: 343, fh: 446, z: 1.32, fx: 0.55, fy: 0.7 },
      { iw: STORY_META.FACE.w, ih: STORY_META.FACE.h, fw: 540, fh: 750, z: 1.08, fx: 0.6, fy: 0.34 },
      { iw: STORY_META.STEPS.w, ih: STORY_META.STEPS.h, fw: 1080, fh: 720, z: 2.66, fx: 0.489, fy: 0.44 },
    ];

    for (const c of cases) {
      const norm = iscCoverNorm(c.iw, c.ih, c.fw, c.fh, c.z, c.fx, c.fy);
      for (const [u, v] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ]) {
        const texU = (u - norm.x) / norm.w;
        const texV = (v - norm.y) / norm.h;
        assert.ok(texU >= -1e-6 && texU <= 1 + 1e-6, `texU out of [0,1]: ${texU}`);
        assert.ok(texV >= -1e-6 && texV <= 1 + 1e-6, `texV out of [0,1]: ${texV}`);
      }
    }
  });
});
