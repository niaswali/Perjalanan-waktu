// FIX: Define the core types for the application.
export enum Era {
  PAST = 'MASA LALU',
  PRESENT = 'MASA KINI',
  FUTURE = 'MASA DEPAN',
}

export interface Choice {
  text: string;
  consequenceSummary: string;
  targetEra?: Era;
}

export interface StorySegment {
  narrative: string;
  choices: Choice[];
  era: Era;
  year: number;
  paradoxLevel: number;
}
