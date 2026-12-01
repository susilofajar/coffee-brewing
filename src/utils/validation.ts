import { APP_CONFIG } from '../config/app.config';
import type { DoseValidationResult } from '../types/brewing';

export function validateCoffeeDose(
  rawDose: unknown,
  ratio: number,
  defaultDose: number
): DoseValidationResult {
  if (rawDose === '' || rawDose === null || rawDose === undefined) {
    return {
      valid: false,
      normalizedDose: defaultDose,
      error: 'Masukkan dosis kopi (gram).',
    };
  }

  const parsed = typeof rawDose === 'number' ? rawDose : Number(String(rawDose).trim());

  if (!Number.isFinite(parsed) || Number.isNaN(parsed)) {
    return {
      valid: false,
      normalizedDose: defaultDose,
      error: 'Dosis harus berupa angka yang valid.',
    };
  }

  if (parsed <= 0) {
    return {
      valid: false,
      normalizedDose: defaultDose,
      error: 'Dosis harus lebih dari 0 gram.',
    };
  }

  if (parsed > APP_CONFIG.doseLimits.max) {
    return {
      valid: false,
      normalizedDose: APP_CONFIG.doseLimits.max,
      error: `Dosis maksimal adalah ${APP_CONFIG.doseLimits.max} gram.`,
    };
  }

  if (parsed * ratio > APP_CONFIG.maxWaterMl) {
    return {
      valid: false,
      normalizedDose: defaultDose,
      error: `Total air melebihi batas maksimal ${APP_CONFIG.maxWaterMl} ml untuk rasio ini.`,
    };
  }

  return {
    valid: true,
    normalizedDose: parsed,
  };
}

export function sanitizeText(value: string, maxLength = 500): string {
  return value.replace(/[<>]/g, '').trim().slice(0, maxLength);
}
