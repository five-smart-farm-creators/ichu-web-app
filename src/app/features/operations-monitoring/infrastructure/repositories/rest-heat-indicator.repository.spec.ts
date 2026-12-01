import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RUNTIME_CONFIG } from '../../../../core/config/runtime-config';
import { RestHeatIndicatorRepository } from './rest-heat-indicator.repository';

const indicatorUrl = 'https://api.example.test/api/v1/ranches/ranch-1/cattle/cattle-1/heat-indicator';

describe('RestHeatIndicatorRepository', () => {
  let http: HttpTestingController;
  let repository: RestHeatIndicatorRepository;

  beforeEach(() => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(), provideHttpClientTesting(), RestHeatIndicatorRepository,
        { provide: RUNTIME_CONFIG, useValue: { apiBaseUrl: 'https://api.example.test/api/v1', firebase: null } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    repository = TestBed.inject(RestHeatIndicatorRepository);
  });

  afterEach(() => {
    try { http.verify(); } finally { TestBed.resetTestingModule(); }
  });

  it('reads the heat indicator of an animal and returns it as the API sends it', async () => {
    const result = repository.get('ranch-1', 'cattle-1');
    const request = http.expectOne(indicatorUrl);
    const body = {
      status: 'InsufficientBaseline', estimatedOnsetAt: null,
      criterion: { activitySigma: 2, temperatureRiseC: 0.3, minReadingsPerDay: 1 },
      baseline: null, recent: null, supportingReadings: [],
    };

    expect(request.request.method).toBe('GET');
    request.flush(body);
    expect(await result).toEqual(body);
  });
});
