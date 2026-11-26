import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembershipCta } from './membership-cta';

describe('MembershipCta', () => {
  let component: MembershipCta;
  let fixture: ComponentFixture<MembershipCta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MembershipCta],
    }).compileComponents();

    fixture = TestBed.createComponent(MembershipCta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
