import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComercianteList } from './comerciante-list';

describe('ComercianteList', () => {
  let component: ComercianteList;
  let fixture: ComponentFixture<ComercianteList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComercianteList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComercianteList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
