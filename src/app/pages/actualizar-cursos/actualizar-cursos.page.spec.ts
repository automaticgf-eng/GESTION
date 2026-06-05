import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActualizarCursosPage } from './actualizar-cursos.page';

describe('ActualizarCursosPage', () => {
  let component: ActualizarCursosPage;
  let fixture: ComponentFixture<ActualizarCursosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ActualizarCursosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
