import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CornerModalComponent } from './corner-modal';

describe('CornerModalComponent', () => {
  let component: CornerModalComponent;
  let fixture: ComponentFixture<CornerModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CornerModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CornerModalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
