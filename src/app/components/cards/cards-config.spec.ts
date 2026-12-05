import { archetypeColor, archetypeLabel, hasArchetype } from './cards-config';

describe('archetype helpers', () => {
  it('colours a Tac Op by its first archetype', () => {
    expect(archetypeColor('Seek And Destroy/Security')).toBe('#7e2a22');
    expect(archetypeColor('Recon')).toBe('#4a5631');
    expect(archetypeColor('Security/Recon')).toBe('#2c4562');
  });

  it('falls back to gunmetal for team-specific archetypes', () => {
    expect(archetypeColor('Kasrkin')).toBe('#2a2e33');
    expect(archetypeColor(undefined)).toBe('#2a2e33');
  });

  it('matches any archetype in a combined string', () => {
    expect(hasArchetype('Infiltration/Recon', 'recon')).toBe(true);
    expect(hasArchetype('Infiltration', 'recon')).toBe(false);
  });

  it('formats labels for display', () => {
    expect(archetypeLabel('Seek And Destroy/Security')).toBe('Seek & Destroy / Security');
  });
});
