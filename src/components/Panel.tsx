import { Ionicons } from '@expo/vector-icons';
import { type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

type PanelProps = {
    visible: boolean;
    titulo: string;
    onCerrar: () => void;
    children: ReactNode;
};

// Una hoja que sube desde abajo. Tocar afuera o la X la cierra.
export function Panel({ visible, titulo, onCerrar, children }: PanelProps) {
    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onCerrar}>
            <View style={styles.contenedor}>
                <Pressable style={styles.fondo} onPress={onCerrar} accessibilityLabel="Cerrar" />
                <View style={styles.hoja}>
                    <View style={styles.encabezado}>
                        <Text style={styles.titulo}>{titulo}</Text>
                        <Pressable style={styles.cerrar} onPress={onCerrar} hitSlop={8} accessibilityLabel="Cerrar">
                            <Ionicons name="close" size={24} color={colores.negro} />
                        </Pressable>
                    </View>
                    <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false}>
                        {children}
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    fondo: {
        ...StyleSheet.absoluteFill,
        backgroundColor: 'rgba(17, 17, 17, 0.4)',
    },
    hoja: {
        maxHeight: '85%',
        backgroundColor: colores.blanco,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 36,
    },
    encabezado: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 22,
        letterSpacing: -0.8,
        color: colores.negro,
    },
    cerrar: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    contenido: {
        gap: 18,
    },
});
