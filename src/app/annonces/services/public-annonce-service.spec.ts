import { TestBed } from '@angular/core/testing';

import { PublicAnnonceService } from './public-annonce-service';

describe('PublicAnnonceService', () => {
  let service: PublicAnnonceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PublicAnnonceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
