import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { TenantOverview } from './tenant-overview';

describe('TenantOverview', () => {
  let component: TenantOverview;
  let fixture: ComponentFixture<TenantOverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenantOverview],
    }).compileComponents();

    fixture = TestBed.createComponent(TenantOverview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
