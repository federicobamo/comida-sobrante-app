import { useRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

type CajasCodigoProps = {
    valor: string;
    onCambio: (texto: string) => void;
    error?: boolean;
};

const LARGO = 6;

export function CajasCodigo({ valor, onCambio, error = false }: CajasCodigoProps) {
    const entradaRef = useRef<TextInput>(null);

    return (
        <Pressable style={styles.fila} onPress={() => entradaRef.current?.focus()}>
            {Array.from({ length: LARGO }).map((_, i) => (
                <View
                    key={i}
                    style={[styles.caja, i === valor.length && styles.cajaActiva, error && styles.cajaError]}
                >
                    <Text style={styles.digito}>{valor.charAt(i)}</Text>
                </View>
            ))}
            <TextInput
                ref={entradaRef}
                style={styles.oculto}
                value={valor}
                onChangeText={(texto) => onCambio(texto.replace(/[^0-9]/g, ''))}
                keyboardType="number-pad"
                maxLength={LARGO}
                autoFocus
            />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    fila: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    caja: {
        width: 48,
        height: 56,
        borderRadius: 14,
        backgroundColor: colores.grisClaro,
        borderWidth: 2,
        borderColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cajaActiva: {
        borderColor: colores.negro,
    },
    cajaError: {
        borderColor: colores.rojoMarca,
    },
    digito: {
        fontFamily: fuentes.titulo,
        fontSize: 24,
        color: colores.negro,
    },
    oculto: {
        position: 'absolute',
        width: 1,
        height: 1,
        opacity: 0,
    },
});



