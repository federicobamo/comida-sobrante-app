import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
type CampoContrasenaProps = {
    etiqueta: string;
    valor: string;
    onCambio: (texto: string) => void;
    placeholder?: string;
};
export function CampoContrasena({ etiqueta, valor, onCambio, placeholder = '' }: CampoContrasenaProps) {
    const [ver, setVer] = useState(false);


    return (
        <View>
            <Text style={styles.etiqueta}>{etiqueta}</Text>
            <View style={styles.campo}>
                <TextInput
                    style={styles.entrada}
                    value={valor}
                    onChangeText={onCambio}
                    placeholder={placeholder}
                    placeholderTextColor={colores.grisTexto}
                    secureTextEntry={!ver}
                    autoCapitalize="none"
                    autoCorrect={false}
                />
                <Pressable onPress={() => setVer(!ver)}>
                    <Ionicons name={ver ? 'eye-off-outline' : 'eye-outline'} size={22} color={colores.grisTexto}/>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    etiqueta: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.negro,
        marginTop: 20,
        marginBottom: 6,
    },
    campo: {
        height: 52,
        borderRadius: 14,
        backgroundColor: colores.grisClaro,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    entrada: {
        flex: 1,
        fontFamily: fuentes.texto,
        fontSize: 16,
        color: colores.negro,
    },
});


