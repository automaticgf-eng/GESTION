import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BuscarCursosPage } from './buscar-cursos.page';

describe('BuscarCursosPage', () => {
  let component: BuscarCursosPage;
  let fixture: ComponentFixture<BuscarCursosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BuscarCursosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
