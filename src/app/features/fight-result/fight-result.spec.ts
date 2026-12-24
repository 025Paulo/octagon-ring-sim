import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FightResult } from './fight-result';

describe('FightResult', () => {
  let component: FightResult;
  let fixture: ComponentFixture<FightResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FightResult],
    }).compileComponents();

    fixture = TestBed.createComponent(FightResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
