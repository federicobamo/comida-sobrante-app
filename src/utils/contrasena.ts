export type ReglaContrasena = {
    texto: string;
    cumple: boolean;
};

export function revisarContrasena(contrasena: string): ReglaContrasena[] {
    return [
        { texto: 'Mínimo 8 caracteres', cumple: contrasena.length >= 8 },
        { texto: 'Al menos un número', cumple: /[0-9]/.test(contrasena) },
        { texto: 'Una letra mayúscula', cumple: /[A-Z]/.test(contrasena) },
    ];
}