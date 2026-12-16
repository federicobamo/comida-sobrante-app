import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { registrarse } from '../api/auth';
import { guardarToken } from '../api/sesion';
import { Boton } from '../components/Boton';
import { CampoContrasena } from '../components/CampoContrasena';
import { Requisito } from '../components/Requisito';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
import { revisarContrasena } from '../utils/contrasena';

export default function Registro() {
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    const requisitos = revisarContrasena(contrasena);

    const correoValido = correo.includes('@') && correo.includes('.');
    const contrasenaValida = requisitos.every((r) => r.cumple);
    const listo = correoValido && contrasenaValida;

    async function crearCuenta() {
        setEnviando(true);
        setError('');
        try {
            const respuesta = await registrarse(correo.trim(), contrasena);
            await guardarToken(respuesta.token);
            router.replace('/ubicacion');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Algo salió mal. Intentá de nuevo.');
        } finally {
            setEnviando(false);
        }
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Pressable style={styles.volver} onPress={() => router.back()}>
                <Ionicons name="chevron-back" size={26} color={colores.negro}/>
            </Pressable>
            <View style={styles.formulario}>
                <Text style={styles.titulo}>Creá tu cuenta</Text>
                <Text style={styles.subtitulo}>La vas a usar para iniciar sesión con tu correo.</Text>
                <Text style={styles.etiqueta}>Correo</Text>
                <TextInput
                    style={styles.campo}
                    value={correo}
                    onChangeText={(texto) => {
                        setCorreo(texto);
                        setError('');
                    }}
                    placeholder="marie@correo.com"
                    placeholderTextColor={colores.grisTexto}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                <CampoContrasena
                    etiqueta="Contraseña"
                    valor={contrasena}
                    onCambio={setContrasena}
                    placeholder="Creá una contraseña"
                />
                <View style={styles.requisitos}>
                    {requisitos.map((requisito) => (
                        <Requisito key={requisito.texto} texto={requisito.texto} cumple={requisito.cumple}/>
                    ))}
                </View>
                {error !== '' && <Text style={styles.error}>{error}</Text>}
            </View>
            <View style={styles.pie}>
                <Boton texto="Crear cuenta" variante="rojo" onPress={crearCuenta}
                       deshabilitado={!listo} cargando={enviando}/>
                <Pressable onPress={() => router.replace('/iniciar-sesion')}>
                    <Text style={styles.enlace}>¿Ya tenés cuenta? Iniciá sesión</Text>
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
    formulario: {
        flex: 1,
        marginTop: 8,
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 32,
        lineHeight: 34,
        letterSpacing: -1.9, // −6 %
        color: colores.negro,
    },
    subtitulo: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
        marginTop: 8,
    },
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
        fontFamily: fuentes.texto,
        fontSize: 16,
        color: colores.negro,
    },
    requisitos: {
        marginTop: 16,
        gap: 10,
    },
    error: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.rojoMarca,
        marginTop: 16,
    },
    pie: {
        gap: 10,
        paddingBottom: 16,
    },
    enlace: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        color: colores.negro,
        textAlign: 'center',
        textDecorationLine: 'underline',
        paddingVertical: 8,
    },
});