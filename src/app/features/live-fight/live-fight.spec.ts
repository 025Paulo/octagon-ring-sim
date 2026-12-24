import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LiveFight } from './live-fight';

describe('LiveFight', () => {
  let component: LiveFight;
  let fixture: ComponentFixture<LiveFight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveFight],
    }).compileComponents();

    fixture = TestBed.createComponent(LiveFight);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
