import { profileUpdateSchema, usernameSchema } from '../schemas/profile';

describe('usernameSchema', () => {
  it('normalises case and whitespace', () => {
    expect(usernameSchema.parse('  MancVintage ')).toBe('mancvintage');
  });

  it.each(['ab', 'a'.repeat(25), 'has space', 'dash-name', 'émoji'])('rejects %p', (value) => {
    expect(usernameSchema.safeParse(value).success).toBe(false);
  });
});

describe('profileUpdateSchema', () => {
  it('rejects bios over 300 characters', () => {
    expect(profileUpdateSchema.safeParse({ bio: 'x'.repeat(301) }).success).toBe(false);
  });

  it('accepts a partial update', () => {
    expect(profileUpdateSchema.parse({ display_name: 'Casey' })).toEqual({ display_name: 'Casey' });
  });
});
