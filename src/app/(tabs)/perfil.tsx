import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { obtenerYo, type Usuario } from '../../api/auth';
import { obtenerMisNegocios, type Negocio } from '../../api/negocio';
import { borrarToken, leerToken } from '../../api/sesion';
import { Boton } from '../../components/Boton';
import { colores } from '../../theme/colores';
import { fuentes } from '../../theme/fuentes';
import { confirmar } from '../../utils/dialogos';

export default function Perfil() {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [error, setError] = useState('');
    const [negocios, setNegocios] = useState<Negocio[]>([]);

    async function cargar() {
        setError('');
        try {
            const token = await leerToken();
            const yo = token === null ? null : await obtenerYo(token);
            if (yo === null) {
                await salir();
                return;
            }
            setUsuario(yo);
            setNegocios(await obtenerMisNegocios().catch(() => []));
        } catch {
            setError('No pudimos cargar tu perfil. Revisá tu conexión.');
        }
    }

    useFocusEffect(
        useCallback(() => {
            cargar();
        }, []),
    );

    async function salir() {
        await borrarToken();
        if (router.canDismiss()) {
            router.dismissAll();
        }
        router.replace('/bienvenida');
    }

    async function cerrarSesion() {
        const seguro = await confirmar('¿Cerrar sesión?', 'Vas a tener que iniciar sesión otra vez para reservar.', 'Cerrar sesión');
        if (seguro) {
            await salir();
        }
    }

    return (
        <SafeAreaView style={styles.pantalla} edges={['top']}>
            <Text style={styles.titulo}>Perfil</Text>

            {usuario === null ? (
                <View style={styles.estado}>
                    {error === '' ? (
                        <ActivityIndicator color={colores.rojoMarca} />
                    ) : (
                        <>
                            <Text style={styles.textoEstado}>{error}</Text>
                            <Boton texto="Reintentar" variante="negro" onPress={cargar} />
                        </>
                    )}
                </View>
            ) : (
                <View style={styles.contenido}>
                    <View style={styles.datos}>
                        <View style={styles.avatar}>
                            <Text style={styles.inicial}>{usuario.nombre.charAt(0).toUpperCase()}</Text>
                        </View>
                        <Text style={styles.nombre}>{usuario.nombre}</Text>
                        <Text style={styles.correo}>{usuario.email}</Text>
                    </View>

                    <Pressable style={styles.fila} onPress={() => router.navigate('/pedidos')}>
                        <Ionicons name="receipt-outline" size={22} color={colores.negro} />
                        <Text style={styles.textoFila}>Mis pedidos</Text>
                        <Ionicons name="chevron-forward" size={20} color={colores.grisTexto} />
                    </Pressable>

                    {negocios.length > 0 && (
                        <Pressable style={styles.fila} onPress={() => router.push('/mi-negocio')}>
                            <Ionicons name="storefront-outline" size={22} color={colores.negro} />
                            <Text style={styles.textoFila}>Mi negocio</Text>
                            <Ionicons name="chevron-forward" size={20} color={colores.grisTexto} />
                        </Pressable>
                    )}
                </View>
            )}

            <Boton texto="Cerrar sesión" variante="gris" icono="log-out-outline" onPress={cerrarSesion} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
        paddingHorizontal: 20,
        paddingBottom: 16,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 28,
        letterSpacing: -1.7, // −6 %
        color: colores.negro,
        marginTop: 8,
        marginBottom: 8,
    },
    estado: {
        flex: 1,
        paddingVertical: 40,
        gap: 16,
    },
    textoEstado: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        color: colores.grisTexto,
        textAlign: 'center',
    },
    contenido: {
        flex: 1,
        gap: 12,
    },
    datos: {
        alignItems: 'center',
        gap: 4,
        marginTop: 16,
        marginBottom: 12,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colores.rojoMarca,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    inicial: {
        fontFamily: fuentes.titulo,
        fontSize: 36,
        color: colores.blanco,
    },
    nombre: {
        fontFamily: fuentes.titulo,
        fontSize: 22,
        color: colores.negro,
    },
    correo: {
        fontFamily: fuentes.texto,
        fontSize: 14,
        color: colores.grisTexto,
    },
    fila: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: colores.grisClaro,
        borderRadius: 14,
        padding: 16,
    },
    textoFila: {
        flex: 1,
        fontFamily: fuentes.textoSemi,
        fontSize: 15,
        color: colores.negro,
    },
});
