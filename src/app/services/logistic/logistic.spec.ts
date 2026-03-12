import { TestBed } from '@angular/core/testing';

import { LogisticService } from './logistic';

describe('Logistic', () => {
  let service: LogisticService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LogisticService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
