import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FightResultComponent } from './fight-result';

describe('FightResultComponent', () => {
  let component: FightResultComponent;
  let fixture: ComponentFixture<FightResultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FightResultComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FightResultComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
