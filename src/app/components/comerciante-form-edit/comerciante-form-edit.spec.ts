import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComercianteFormEdit } from './comerciante-form-edit';

describe('ComercianteFormEdit', () => {
  let component: ComercianteFormEdit;
  let fixture: ComponentFixture<ComercianteFormEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComercianteFormEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComercianteFormEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
