import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { colores } from '../theme/colores';

type EstrellasProps = {
    valor: number;
    onCambiar?: (estrellas: number) => void;
    tamano?: number;
};

// Sin onCambiar solo muestra; con onCambiar se puede tocar
export function Estrellas({ valor, onCambiar, tamano = 32 }: EstrellasProps) {
    return (
        <View style={styles.fila} accessibilityLabel={valor + ' de 5 estrellas'}>
            {[1, 2, 3, 4, 5].map((numero) => {
                const llena = numero <= valor;
                const icono = (
                    <Ionicons
                        name={llena ? 'star' : 'star-outline'}
                        size={tamano}
                        color={llena ? colores.rojoMarca : colores.grisTexto}
                    />
                );
                if (onCambiar === undefined) {
                    return <View key={numero}>{icono}</View>;
                }
                return (
                    <Pressable
                        key={numero}
                        onPress={() => onCambiar(numero)}
                        hitSlop={4}
                        accessibilityRole="button"
                        accessibilityLabel={numero + (numero === 1 ? ' estrella' : ' estrellas')}
                    >
                        {icono}
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    fila: {
        flexDirection: 'row',
        gap: 6,
    },
});
