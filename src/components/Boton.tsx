import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

type NombreIcono = keyof typeof Ionicons.glyphMap;

type BotonProps = {
    texto: string;
    variante: 'negro' | 'gris' | 'rojo';
    icono?: NombreIcono;
    iconoDerecha?: NombreIcono;
    onPress?: () => void;
    deshabilitado?: boolean;
    cargando?: boolean;
};

const fondos = {
    negro: colores.negro,
    gris: colores.grisClaro,
    rojo: colores.rojoMarca,
};

const colorTexto = {
    negro: colores.blanco,
    gris: colores.negro,
    rojo: colores.blanco,
};

export function Boton({
                          texto, variante, icono, iconoDerecha, onPress, deshabilitado = false, cargando = false,
                      }: BotonProps) {
    const color = colorTexto[variante];
    return (
        <Pressable
            onPress={onPress}
            disabled={deshabilitado || cargando}
            style={[
                styles.boton,
                { backgroundColor: fondos[variante] },
                iconoDerecha && styles.conIconoDerecha,
                deshabilitado && styles.deshabilitado,
            ]}
        >
            {cargando ? (
                <ActivityIndicator color={color} />
            ) : (
                <>
                    {icono && <Ionicons name={icono} size={20} color={color} />}
                    <Text style={[styles.texto, { color }]}>{texto}</Text>
                    {iconoDerecha && <Ionicons name={iconoDerecha} size={20} color={color} />}
                </>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    boton: {
        height: 56,
        borderRadius: 999,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    conIconoDerecha: {
        justifyContent: 'space-between',
        paddingHorizontal: 24,
    },
    texto: {
        fontFamily: fuentes.textoSemi,
        fontSize: 16,
    },
    deshabilitado: {
        opacity: 0.4,
    },
});