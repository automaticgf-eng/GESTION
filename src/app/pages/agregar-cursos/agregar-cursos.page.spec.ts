import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgregarCursosPage } from './agregar-cursos.page';

describe('AgregarCursosPage', () => {
  let component: AgregarCursosPage;
  let fixture: ComponentFixture<AgregarCursosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AgregarCursosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
