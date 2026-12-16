import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { iniciarSesion } from '../api/auth';
import { guardarToken } from '../api/sesion';
import { Boton } from '../components/Boton';
import { CampoContrasena } from '../components/CampoContrasena';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function IniciarSesion() {
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    async function entrar() {
        if (!correo.includes('@')) {
            setError('Escribí un correo válido.');
            return;
        }
        if (contrasena.length < 8) {
            setError('La contraseña tiene al menos 8 caracteres.');
            return;
        }

        setEnviando(true);
        setError('');
        try {
            const respuesta = await iniciarSesion(correo.trim(), contrasena);
            await guardarToken(respuesta.token);
            router.replace('/inicio');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Algo salió mal. Intentá de nuevo.');
        } finally {
            setEnviando(false);
        }
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Pressable style={styles.volver} onPress={() => router.back()}>
                <Ionicons name="chevron-back" size={26} color={colores.negro} />
            </Pressable>

            <View style={styles.encabezado}>
                <View style={styles.logo}>
                    <Text style={styles.textoLogo}>LOGO</Text>
                </View>
                <Text style={styles.titulo}>¡Hola de nuevo!</Text>
                <Text style={styles.subtitulo}>Iniciá sesión con tu correo y contraseña</Text>
            </View>

            <View style={styles.formulario}>
                <Text style={styles.etiqueta}>Correo</Text>
                <TextInput
                    style={styles.campo}
                    value={correo}
                    onChangeText={(texto) => { setCorreo(texto); setError(''); }}
                    placeholder="marie@correo.com"
                    placeholderTextColor={colores.grisTexto}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                <CampoContrasena
                    etiqueta="Contraseña"
                    valor={contrasena}
                    onCambio={(texto) => { setContrasena(texto); setError(''); }}
                    placeholder="Mínimo 8 caracteres"
                />

                {error !== '' && <Text style={styles.error}>{error}</Text>}

                <Pressable style={styles.olvido} onPress={() => router.push('/recuperar')}>
                    <Text style={styles.enlace}>¿Olvidaste tu contraseña?</Text>
                </Pressable>
            </View>

            <View style={styles.botones}>
                <Boton texto="Iniciar sesión" variante="rojo" onPress={entrar} cargando={enviando} />
                <Text style={styles.separador}>o</Text>
                <Boton texto="Continuar con Apple" variante="negro" icono="logo-apple" />
                <Boton texto="Continuar con Google" variante="gris" icono="logo-google" />
                <Pressable onPress={() => router.push('/registro')}>
                    <Text style={styles.enlaceCentro}>¿No tenés cuenta? Registrate</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
        paddingHorizontal: 20,
    },
    volver: {
        width: 44,
        height: 44,
        justifyContent: 'center',
    },
    encabezado: {
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
    },
    logo: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: colores.rojoMarca,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    textoLogo: {
        fontFamily: fuentes.titulo,
        fontSize: 13,
        color: colores.blanco,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 34,
        letterSpacing: -2, // −6 %
        color: colores.negro,
    },
    subtitulo: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        color: colores.grisTexto,
    },
    formulario: {
        flex: 1,
        marginTop: 24,
    },
    etiqueta: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.negro,
        marginTop: 16,
        marginBottom: 6,
    },
    campo: {
        height: 52,
        borderRadius: 14,
        backgroundColor: colores.grisClaro,
        paddingHorizontal: 16,
        fontFamily: fuentes.texto,
        fontSize: 16,
        color: colores.negro,
    },
    error: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.rojoMarca,
        marginTop: 8,
    },
    olvido: {
        alignSelf: 'flex-end',
        marginTop: 12,
    },
    enlace: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.negro,
        textDecorationLine: 'underline',
    },
    botones: {
        gap: 10,
        paddingBottom: 16,
    },
    separador: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        color: colores.grisTexto,
        textAlign: 'center',
    },
    enlaceCentro: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        color: colores.negro,
        textAlign: 'center',
        textDecorationLine: 'underline',
        paddingVertical: 8,
    },
});