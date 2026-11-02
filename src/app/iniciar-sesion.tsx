import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../components/Boton';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function IniciarSesion() {
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [verContrasena, setVerContrasena] = useState(false);
    const [error, setError] = useState('');

    function iniciarSesion() {
        if (!correo.includes('@')) {
            setError('Escribí un correo válido.');
            return;
        }
        if (contrasena.length < 8) {
            setError('La contraseña tiene al menos 8 caracteres.');
            return;
        }
        // Prueba temporal: después lo revisa la API
        if (correo === 'marie@correo.com' && contrasena === '12345678') {
            setError('');
            console.log('Sesión iniciada:', correo);
        } else {
            setError('Correo o contraseña incorrectos.');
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
                {/* Correo */}
                <Text style={styles.etiqueta}>Correo</Text>
                <TextInput
                    style={styles.campo}
                    value={correo}
                    onChangeText={setCorreo}
                    placeholder="marie@correo.com"
                    placeholderTextColor={colores.grisTexto}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                {/* Contraseña */}
                <Text style={styles.etiqueta}>Contraseña</Text>
                <View style={styles.campoConIcono}>
                    <TextInput
                        style={styles.campoInterno}
                        value={contrasena}
                        onChangeText={setContrasena}
                        placeholder="Mínimo 8 caracteres"
                        placeholderTextColor={colores.grisTexto}
                        secureTextEntry={!verContrasena}
                        autoCapitalize="none"
                    />
                    <Pressable onPress={() => setVerContrasena(!verContrasena)}>
                        <Ionicons
                            name={verContrasena ? 'eye-off-outline' : 'eye-outline'}
                            size={22}
                            color={colores.grisTexto}
                        />
                    </Pressable>
                </View>

                {/* Error: solo aparece si hay algo que decir */}
                {error !== '' && <Text style={styles.error}>{error}</Text>}

                <Pressable style={styles.olvido}>
                    <Text style={styles.enlace}>¿Olvidaste tu contraseña?</Text>
                </Pressable>
            </View>

            {/* Botones */}
            <View style={styles.botones}>
                <Boton texto="Iniciar sesión" variante="rojo" onPress={iniciarSesion} />
                <Text style={styles.separador}>o</Text>
                <Boton texto="Continuar con Apple" variante="negro" icono="logo-apple" />
                <Boton texto="Continuar con Google" variante="gris" icono="logo-google" />
                <Pressable>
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
        letterSpacing: -2, // −6 % de 34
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
    campoConIcono: {
        height: 52,
        borderRadius: 14,
        backgroundColor: colores.grisClaro,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    campoInterno: {
        flex: 1,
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