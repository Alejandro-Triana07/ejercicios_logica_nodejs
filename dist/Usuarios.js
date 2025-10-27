"use strict";
class UsuarioService {
    constructor() {
        this.usuarios = [];
    }
    crear(usuario) {
        this.usuarios.push(usuario);
    }
    desactivar(id) {
        const user = this.usuarios.find((u) => u.id === id);
        if (user)
            user.activo = false;
    }
    listarActivos() {
        return this.usuarios.filter((u) => u.activo);
    }
}
const usuariosService = new UsuarioService();
usuariosService.crear({ id: 1, nombre: "Carlos", correo: "carlos@mail.com", activo: true });
usuariosService.crear({ id: 2, nombre: "Ana", correo: "ana@mail.com", activo: false });
console.log(usuariosService.listarActivos());
