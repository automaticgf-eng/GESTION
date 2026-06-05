import { Injectable } from '@angular/core';
import { Database, ref, push, set, remove, update, onValue } from '@angular/fire/database';
import { Curso } from '../models/curso.model';
import { Usuario } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  constructor(private db: Database) {}

  agregarCurso(curso: Curso) {
    const cursoRef = push(ref(this.db, 'cursos'));
    return set(cursoRef, curso);
  }

  obtenerCursos(callback: (cursos: Curso[]) => void) {
    const cursosRef = ref(this.db, 'cursos');

    onValue(cursosRef, snapshot => {
      const data = snapshot.val();
      const cursos: Curso[] = [];

      if (data) {
        Object.keys(data).forEach(id => {
          cursos.push({ id, ...data[id] });
        });
      }

      callback(cursos);
    });
  }

  actualizarCurso(id: string, curso: Curso) {
    return update(ref(this.db, `cursos/${id}`), curso);
  }

  eliminarCurso(id: string) {
    return remove(ref(this.db, `cursos/${id}`));
  }

  inscribirUsuario(usuario: Usuario) {
    const usuarioRef = push(ref(this.db, 'usuarios'));
    return set(usuarioRef, usuario);
  }

  obtenerUsuarios(callback: (usuarios: Usuario[]) => void) {
    const usuariosRef = ref(this.db, 'usuarios');

    onValue(usuariosRef, snapshot => {
      const data = snapshot.val();
      const usuarios: Usuario[] = [];

      if (data) {
        Object.keys(data).forEach(id => {
          usuarios.push({ id, ...data[id] });
        });
      }

      callback(usuarios);
    });
  }

  actualizarUsuario(id: string, usuario: Usuario) {
    return update(ref(this.db, `usuarios/${id}`), usuario);
  }

  eliminarUsuario(id: string) {
    return remove(ref(this.db, `usuarios/${id}`));
  }
}