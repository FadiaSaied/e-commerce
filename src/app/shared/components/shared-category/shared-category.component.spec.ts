import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SharedCategoryComponent } from './shared-category.component';

describe('SharedCategoryComponent', () => {
  let component: SharedCategoryComponent;
  let fixture: ComponentFixture<SharedCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedCategoryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SharedCategoryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
