import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../components/Boton';
import { CajasCodigo } from '../components/CajasCodigo';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
import { enmascararDestino } from '../utils/enmascarar';

export default function Codigo() {
    const { canal = 'correo', destino = '' } =
        useLocalSearchParams<{ canal?: string; destino?: string }>();
    const [codigo, setCodigo] = useState('');
    const [error, setError] = useState('');
    const [segundos, setSegundos] = useState(30);

    const esSms = canal === 'sms';
    const listo = codigo.length === 6;

    useEffect(() => {
        if (segundos === 0) return;
        const reloj = setTimeout(() => setSegundos(segundos - 1), 1000);
        return () => clearTimeout(reloj);
    }, [segundos]);

    function cambiarCodigo(texto: string) {
        setCodigo(texto);
        setError('');
    }

    function verificar() {
// Prueba temporal: después lo revisa tu API
        if (codigo !== '123456') {
            setError('El código no es correcto. Revisalo e intentá de nuevo.');
            return;
        }
        router.replace('/nueva-contrasena');
    }

    function reenviar() {
        setSegundos(30);
        setCodigo('');
        console.log('Código reenviado a', destino);
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.barra}>
                <Pressable style={styles.volver} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={22} color={colores.negro} />
                </Pressable>
                <Text style={styles.ayuda}>Ayuda</Text>
            </View>

            <View style={styles.contenido}>
                <View style={styles.circulo}>
                    <Ionicons
                        name={esSms ? 'chatbubble-ellipses-outline' : 'mail-outline'}
                        size={44}
                        color={colores.blanco}
                    />
                </View>

                <Text style={styles.titulo}>{esSms ? 'Te enviamos un SMS' : 'Revisá tu correo'}</Text>
                <Text style={styles.texto}>
                    Ingresá el código de 6 dígitos que enviamos a {enmascararDestino(canal, destino)}
                </Text>

                <CajasCodigo valor={codigo} onCambio={cambiarCodigo} error={error !== ''} />
                {error !== '' && <Text style={styles.error}>{error}</Text>}

                {segundos > 0 ? (
                    <Text style={styles.espera}>Reenviar código en {segundos} s</Text>
                ) : (
                    <Pressable onPress={reenviar}>
                        <Text style={styles.enlace}>¿No te llegó? Reenviar código</Text>
                    </Pressable>
                )}

                <Pressable onPress={() => router.back()}>
                    <Text style={styles.cambiar}>
                        {esSms ? 'Prefiero recibirlo por correo' : 'Prefiero recibirlo por SMS'}
                    </Text>
                </Pressable>
            </View>

            <View style={styles.pie}>
                <Boton texto="Listo" variante="rojo" onPress={verificar} deshabilitado={!listo} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
    },
    barra: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    volver: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colores.grisClaro,
        justifyContent: 'center',
        alignItems: 'center',
    },
    ayuda: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.negro,
        backgroundColor: colores.grisClaro,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 999,
        overflow: 'hidden',
    },
    contenido: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 24,
        alignItems: 'center',
        gap: 12,
    },
    circulo: {
        width: 104,
        height: 104,
        borderRadius: 52,
        backgroundColor: colores.rojoMarca,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 30,
        lineHeight: 34,
        letterSpacing: -1.8,
        color: colores.negro,
        textAlign: 'center',
    },
    texto: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
        textAlign: 'center',
        marginBottom: 12,
    },
    error: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.rojoMarca,
        textAlign: 'center',
    },
    espera: {
        fontFamily: fuentes.texto,
        fontSize: 14,
        color: colores.grisTexto,
        marginTop: 12,
    },
    enlace: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        color: colores.negro,
        textDecorationLine: 'underline',
        marginTop: 12,
    },
    cambiar: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
        textDecorationLine: 'underline',
    },
    pie: {
        paddingHorizontal: 20,
        paddingBottom: 16,
    },
});

