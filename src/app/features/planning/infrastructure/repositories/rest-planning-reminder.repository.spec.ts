import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RUNTIME_CONFIG } from '../../../../core/config/runtime-config';
import { RestPlanningReminderRepository } from './rest-planning-reminder.repository';

const remindersUrl = 'https://api.example.test/api/v1/ranches/ranch-1/planning-reminders';

describe('RestPlanningReminderRepository', () => {
  let http: HttpTestingController;
  let repository: RestPlanningReminderRepository;

  beforeEach(() => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(), provideHttpClientTesting(), RestPlanningReminderRepository,
        { provide: RUNTIME_CONFIG, useValue: { apiBaseUrl: 'https://api.example.test/api/v1', firebase: null } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    repository = TestBed.inject(RestPlanningReminderRepository);
  });

  afterEach(() => {
    try { http.verify(); } finally { TestBed.resetTestingModule(); }
  });

  it('reads the reminders of the ranch for the chosen look-ahead window', async () => {
    const result = repository.list('ranch-1', 7);
    const request = http.expectOne(req => req.url === remindersUrl);

    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('leadDays')).toBe('7');
    request.flush([{
      activityId: 'activity-1', title: 'Vaccinate herd', campaignId: null, campaignKind: 'Sanitary', scheduledAt: '2026-12-03T08:00:00Z', pendingCattleCount: 4,
    }]);
    expect(await result).toHaveLength(1);
  });
});
