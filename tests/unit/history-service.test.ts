import { describe, it, expect, beforeEach } from 'vitest';
import { historyService } from '../../src/services/history.service';

describe('historyService', () => {
  beforeEach(() => {
    historyService.clearBrewingHistory();
  });

  it('records and retrieves brewing sessions in newest-first order', () => {
    historyService.recordBrewSession({
      slug: 'v60-classic',
      recipeName: 'V60 Classic',
      mode: 'hot',
      doseG: 15,
      totalWaterMl: 250,
      durationSec: 180,
    });

    const history = historyService.getBrewingHistory();
    expect(history).toHaveLength(1);
    expect(history[0].slug).toBe('v60-classic');
    expect(history[0].recipeName).toBe('V60 Classic');
    expect(history[0].doseG).toBe(15);
    expect(history[0].totalWaterMl).toBe(250);
    expect(history[0].durationSec).toBe(180);
    expect(history[0].id).toContain('v60-classic-');
  });

  it('caps brewing history at 20 entries', () => {
    for (let i = 0; i < 25; i++) {
      historyService.recordBrewSession({
        slug: `recipe-${i}`,
        recipeName: `Recipe ${i}`,
        mode: 'hot',
        doseG: 15,
        totalWaterMl: 240,
        durationSec: 150,
      });
    }

    const history = historyService.getBrewingHistory();
    expect(history).toHaveLength(20);
    expect(history[0].slug).toBe('recipe-24');
  });

  it('removes a single brewing session by id and clears all history', () => {
    historyService.recordBrewSession({
      slug: 'aeropress-standard',
      recipeName: 'AeroPress Standard',
      mode: 'hot',
      doseG: 16,
      totalWaterMl: 240,
      durationSec: 120,
    });

    const [entry] = historyService.getBrewingHistory();
    const afterRemove = historyService.removeBrewSession(entry.id);
    expect(afterRemove).toHaveLength(0);
    expect(historyService.getBrewingHistory()).toHaveLength(0);

    historyService.recordBrewSession({
      slug: 'kopi-tubruk',
      recipeName: 'Kopi Tubruk',
      mode: 'hot',
      doseG: 12,
      totalWaterMl: 180,
      durationSec: 240,
    });
    historyService.clearBrewingHistory();
    expect(historyService.getBrewingHistory()).toHaveLength(0);
  });

  it('saves and retrieves custom brew config', () => {
    historyService.saveConfig('v60-classic', 20, 'iced', ['ice'], 15, 'hario-v60', 92);
    const saved = historyService.getSavedConfig('v60-classic');
    expect(saved).toBeDefined();
    expect(saved?.doseG).toBe(20);
    expect(saved?.mode).toBe('iced');
    expect(saved?.ratioOverride).toBe(15);
    expect(saved?.dripperId).toBe('hario-v60');
    expect(saved?.temperatureOverride).toBe(92);
  });
});
