import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TitleOfSectionsComponent } from './title-of-sections.component';

describe('TitleOfSectionsComponent', () => {
  let component: TitleOfSectionsComponent;
  let fixture: ComponentFixture<TitleOfSectionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TitleOfSectionsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TitleOfSectionsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
