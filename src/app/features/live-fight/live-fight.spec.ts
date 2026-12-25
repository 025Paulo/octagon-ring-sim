import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LiveFightComponent } from './live-fight';

describe('LiveFightComponent', () => {
  let component: LiveFightComponent;
  let fixture: ComponentFixture<LiveFightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveFightComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LiveFightComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
