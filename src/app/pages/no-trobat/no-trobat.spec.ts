import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoTrobat } from './no-trobat';

describe('NoTrobat', () => {
  let component: NoTrobat;
  let fixture: ComponentFixture<NoTrobat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoTrobat],
    }).compileComponents();

    fixture = TestBed.createComponent(NoTrobat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
