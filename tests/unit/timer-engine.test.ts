import { describe, it, expect } from 'vitest';
import { BrewTimerEngine } from '../../src/engine/timer-engine';
import { calculateBrew } from '../../src/engine/calculator';
import { recipeService } from '../../src/services/recipe.service';

describe('BrewTimerEngine (Timestamp-based)', () => {
  const v60 = recipeService.getRecipeBySlug('v60-classic')!;
  const calc = calculateBrew({ recipe: v60, coffeeDoseG: 15, mode: 'hot' });

  it('tracks elapsed time accurately using timestamps across start, pause, resume, and completion', () => {
    const engine = new BrewTimerEngine(calc.stages, calc.totalDurationSec);

    expect(engine.getSnapshot(1000).status).toBe('idle');

    engine.start(1000);
    // Simulate 50s elapsed (even if tab was throttled)
    const snap50 = engine.getSnapshot(51000);
    expect(snap50.status).toBe('running');
    expect(snap50.elapsedSec).toBe(50);
    expect(snap50.currentStage?.id).toBe('first-pour');
    expect(snap50.nextStage?.id).toBe('second-pour');

    // Pause at 51000
    engine.pause(51000);
    const snapPaused = engine.getSnapshot(80000);
    expect(snapPaused.status).toBe('paused');
    expect(snapPaused.elapsedSec).toBe(50);

    // Resume at 80000 and advance 100s -> total 150s (completed)
    engine.resume(80000);
    const snapDone = engine.getSnapshot(180000);
    expect(snapDone.status).toBe('completed');
    expect(snapDone.elapsedSec).toBe(150);
    expect(snapDone.progressPercent).toBe(100);

    // Reset
    engine.reset();
    expect(engine.getSnapshot(185000).status).toBe('idle');
    expect(engine.getSnapshot(185000).elapsedSec).toBe(0);
  });
});
