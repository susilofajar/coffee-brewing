import type { CalculatedStage } from '../types/brewing';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

export interface TimerSnapshot {
  status: TimerStatus;
  elapsedSec: number;
  totalDurationSec: number;
  remainingSec: number;
  progressPercent: number;
  currentStage: CalculatedStage | null;
  nextStage: CalculatedStage | null;
  stageElapsedSec: number;
  stageRemainingSec: number;
}

export class BrewTimerEngine {
  private stages: CalculatedStage[];
  private totalDurationSec: number;
  private status: TimerStatus = 'idle';
  private startedAtMs: number | null = null;
  private accumulatedMs = 0;

  constructor(stages: CalculatedStage[], totalDurationSec: number) {
    this.stages = stages;
    this.totalDurationSec = Math.max(0, totalDurationSec);
  }

  public updateStages(stages: CalculatedStage[], totalDurationSec: number): void {
    this.stages = stages;
    this.totalDurationSec = Math.max(0, totalDurationSec);
    if (this.status === 'idle') {
      this.accumulatedMs = 0;
    }
  }

  public start(nowMs = Date.now()): void {
    if (this.status === 'running') return;
    if (this.status === 'completed') {
      this.accumulatedMs = 0;
    }
    this.startedAtMs = nowMs;
    this.status = 'running';
  }

  public pause(nowMs = Date.now()): void {
    if (this.status !== 'running' || this.startedAtMs === null) return;
    this.accumulatedMs += Math.max(0, nowMs - this.startedAtMs);
    this.startedAtMs = null;
    this.status = 'paused';
  }

  public resume(nowMs = Date.now()): void {
    if (this.status !== 'paused') return;
    this.startedAtMs = nowMs;
    this.status = 'running';
  }

  public reset(): void {
    this.status = 'idle';
    this.startedAtMs = null;
    this.accumulatedMs = 0;
  }

  public finishEarly(nowMs = Date.now()): void {
    if (this.status === 'running' && this.startedAtMs !== null) {
      this.accumulatedMs += Math.max(0, nowMs - this.startedAtMs);
    }
    this.startedAtMs = null;
    this.status = 'completed';
  }

  public getSnapshot(nowMs = Date.now()): TimerSnapshot {
    let rawElapsedMs = this.accumulatedMs;
    if (this.status === 'running' && this.startedAtMs !== null) {
      rawElapsedMs += Math.max(0, nowMs - this.startedAtMs);
    }

    const rawElapsedSec = rawElapsedMs / 1000;
    const elapsedSec =
      this.totalDurationSec > 0 ? Math.min(rawElapsedSec, this.totalDurationSec) : rawElapsedSec;

    if (this.status === 'running' && this.totalDurationSec > 0 && rawElapsedSec >= this.totalDurationSec) {
      this.accumulatedMs = this.totalDurationSec * 1000;
      this.startedAtMs = null;
      this.status = 'completed';
    }

    const remainingSec = Math.max(0, this.totalDurationSec - elapsedSec);
    const progressPercent =
      this.totalDurationSec > 0 ? Math.min(100, (elapsedSec / this.totalDurationSec) * 100) : 0;

    let currentStage: CalculatedStage | null = null;
    let nextStage: CalculatedStage | null = null;

    if (this.stages.length > 0) {
      if (this.status === 'completed') {
        currentStage = this.stages[this.stages.length - 1];
      } else {
        for (let i = 0; i < this.stages.length; i++) {
          const st = this.stages[i];
          if (elapsedSec >= st.startTime && elapsedSec < st.endTime) {
            currentStage = st;
            nextStage = this.stages[i + 1] ?? null;
            break;
          }
        }
        if (!currentStage) {
          currentStage = this.stages[0];
          nextStage = this.stages[1] ?? null;
        }
      }
    }

    const stageElapsedSec = currentStage ? Math.max(0, elapsedSec - currentStage.startTime) : 0;
    const stageRemainingSec = currentStage
      ? Math.max(0, currentStage.endTime - elapsedSec)
      : 0;

    return {
      status: this.status,
      elapsedSec,
      totalDurationSec: this.totalDurationSec,
      remainingSec,
      progressPercent,
      currentStage,
      nextStage,
      stageElapsedSec,
      stageRemainingSec,
    };
  }
}
