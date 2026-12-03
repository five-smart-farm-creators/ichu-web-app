import { isReminderLeadDays } from './planning-reminder.model';

describe('isReminderLeadDays', () => {
  it('accepts the offered look-ahead windows', () => {
    expect([1, 3, 7, 14].every(isReminderLeadDays)).toBe(true);
  });

  it('rejects other numbers and values that are not numbers', () => {
    expect(isReminderLeadDays(2)).toBe(false);
    expect(isReminderLeadDays(30)).toBe(false);
    expect(isReminderLeadDays('3')).toBe(false);
    expect(isReminderLeadDays(null)).toBe(false);
  });
});
