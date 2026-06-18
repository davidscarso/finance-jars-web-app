import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuickInput } from './quick-input';

describe('QuickInput', () => {
  let component: QuickInput;
  let fixture: ComponentFixture<QuickInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuickInput],
    }).compileComponents();

    fixture = TestBed.createComponent(QuickInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
