import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function Codigo() {
    const { canal, destino } = useLocalSearchParams<{ canal: string; destino: string }>();

    return (
        <SafeAreaView style={styles.pantalla}>
            <Pressable onPress={() => router.back()}>
                <Text style={styles.volver}>‹ Volver</Text>
            </Pressable>
            <View style={styles.centro}>
                <Text style={styles.titulo}>
                    {canal === 'sms' ? 'Revisá tus mensajes' : 'Revisá tu correo'}
                </Text>
                <Text style={styles.texto}>Enviamos un código a {destino}</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: { flex: 1, backgroundColor: colores.blanco, padding: 20 },
    volver: { fontFamily: fuentes.textoSemi, fontSize: 15, color: colores.negro },
    centro: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8, paddingHorizontal: 12 },
    titulo: { fontFamily: fuentes.titulo, fontSize: 32, lineHeight: 36, letterSpacing: -1, color: colores.negro, textAlign: 'center' },
    texto: { fontFamily: fuentes.texto, fontSize: 15, lineHeight: 22, color: colores.grisTexto, textAlign: 'center' },
});