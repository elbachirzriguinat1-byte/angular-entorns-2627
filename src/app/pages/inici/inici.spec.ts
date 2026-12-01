import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Inici } from './inici';

describe('Inici', () => {
  let component: Inici;
  let fixture: ComponentFixture<Inici>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inici],
    }).compileComponents();

    fixture = TestBed.createComponent(Inici);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
