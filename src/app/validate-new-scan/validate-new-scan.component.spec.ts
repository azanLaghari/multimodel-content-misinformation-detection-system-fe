import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidateNewScanComponent } from './validate-new-scan.component';

describe('ValidateNewScan', () => {
  let component: ValidateNewScan;
  let fixture: ComponentFixture<ValidateNewScan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ValidateNewScan],
    }).compileComponents();

    fixture = TestBed.createComponent(ValidateNewScan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
