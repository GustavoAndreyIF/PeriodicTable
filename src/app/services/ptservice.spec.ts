import { TestBed } from '@angular/core/testing';

import { PTService } from './ptservice';

describe('PTService', () => {
  let service: PTService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PTService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
