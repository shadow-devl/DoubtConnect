import { Doubt, Helper } from '@shared/types';

export interface MatchResult {
  helper: Helper;
  score: number;
  reasons: string[];
  matchLevel: 'Best Match' | 'Great Match' | 'Alternative Option';
}

export function calculateHelperMatches(doubt: Partial<Doubt>, helpers: Helper[]): MatchResult[] {
  return helpers
    .map((helper) => {
      let score = 0;
      const reasons: string[] = [];

      // 1. Subject compatibility (40 pts)
      if (doubt.subject && helper.subjects.includes(doubt.subject)) {
        score += 40;
        reasons.push(`Expertise in ${doubt.subject}`);
      }

      // 2. Topic compatibility (30 pts)
      if (doubt.topic && helper.topics.some((t) => t.toLowerCase().includes(doubt.topic!.toLowerCase()))) {
        score += 30;
        reasons.push(`Specialist in ${doubt.topic} concepts`);
      } else if (helper.topics.length > 0) {
        score += 10;
        reasons.push(`Covers related topics: ${helper.topics.slice(0, 2).join(', ')}`);
      }

      // 3. Availability status (20 pts)
      if (helper.availabilityStatus === 'available') {
        score += 20;
        reasons.push('Currently online and accepting questions');
      } else if (helper.availabilityStatus === 'available_soon') {
        score += 12;
        reasons.push('Available within 30 minutes');
      } else {
        score += 5;
        reasons.push('Available for scheduled booking');
      }

      // 4. Preferred format compatibility (10 pts)
      if (
        helper.preferredFormat === 'both' ||
        !doubt.preferredFormat ||
        doubt.preferredFormat === helper.preferredFormat
      ) {
        score += 10;
        reasons.push(
          helper.preferredFormat === 'both'
            ? 'Offers both live video and in-person peer help'
            : `Supports ${helper.preferredFormat === 'online' ? 'online screen-sharing' : 'in-person'} sessions`
        );
      }

      // 5. Rating bonus (up to 10 pts)
      if (helper.rating >= 4.8) {
        score += 10;
        reasons.push(`Exceptional student rating (${helper.rating}/5 from ${helper.reviewCount} peers)`);
      } else if (helper.rating >= 4.5) {
        score += 6;
        reasons.push(`Strong peer feedback (${helper.rating}/5)`);
      }

      let matchLevel: MatchResult['matchLevel'] = 'Alternative Option';
      if (score >= 80) matchLevel = 'Best Match';
      else if (score >= 60) matchLevel = 'Great Match';

      return {
        helper,
        score,
        reasons: reasons.slice(0, 3),
        matchLevel,
      };
    })
    .sort((a, b) => b.score - a.score);
}
