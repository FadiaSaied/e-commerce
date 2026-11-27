import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SharedBgComponent } from './shared-bg.component';

describe('SharedBgComponent', () => {
  let component: SharedBgComponent;
  let fixture: ComponentFixture<SharedBgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedBgComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SharedBgComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
