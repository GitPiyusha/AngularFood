import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCards } from './add-cards';

describe('AddCards', () => {
  let component: AddCards;
  let fixture: ComponentFixture<AddCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddCards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
