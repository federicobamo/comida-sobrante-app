import {API_URL} from "@/api/config";

export type Usuario = {

    id: number;
    nombre: string;
    email: string;
};

export type RespuestasAuth = {
    token: string;
    usuario: Usuario;
};

async function pedirAuth(ruta: string, cuerpo: object): Promise<RespuestasAuth> {
    let respuesta: Response;
    try {
        respuesta = await fetch(API_URL + ruta, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(cuerpo),
        });
    } catch {
        throw new Error('No pudimos conectar. Revisa tu conexión.')
    }

    const datos = await respuesta.json().catch(() => ({}));
    if (!respuesta.ok) {
        const mensaje = typeof datos.detail === 'string' ? datos.detail : 'Revise los datos e intentá de neuvo.';
        throw new Error(mensaje);
    }
    return datos;
}

export function registrarse(email: string, contrasena: string) {
    return pedirAuth('/auth/registro', {email, contrasena});
}

export function iniciarSesion(email: string, contrasena: string) {
    return pedirAuth('/auth/login', { email, contrasena });
}

export async function obtenerYo(token: string): Promise<Usuario | null> {
    const respuesta = await fetch(API_URL + '/auth/yo', {
        headers: { Authorization: 'Bearer ' + token },
    });
    if (respuesta.status === 401) {
        return null;
    }
    if (!respuesta.ok) {
        throw new Error('No pudimos revisar tu sesión.');
    }
    return respuesta.json();
}