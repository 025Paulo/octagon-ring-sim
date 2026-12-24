import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CornerModal } from './corner-modal';

describe('CornerModal', () => {
  let component: CornerModal;
  let fixture: ComponentFixture<CornerModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CornerModal],
    }).compileComponents();

    fixture = TestBed.createComponent(CornerModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
