import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberRegistration } from './member-registration';

describe('MemberRegistration', () => {
  let component: MemberRegistration;
  let fixture: ComponentFixture<MemberRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemberRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(MemberRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
