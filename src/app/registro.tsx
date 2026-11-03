import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../components/Boton';
import { Requisito } from '../components/Requisito';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';

export default function Registro() {
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [verContrasena, setVerContrasena] = useState(false);
    const [error, setError] = useState('');

    const requisitos = [
        { texto: 'Mínimo 8 caracteres', cumple: contrasena.length >= 8 },
        { texto: 'Al menos un número', cumple: /[0-9]/.test(contrasena) },
        { texto: 'Una letra mayúscula', cumple: /[A-Z]/.test(contrasena) },
    ];

    const correoValido = correo.includes('@') && correo.includes('.');
    const contrasenaValida = requisitos.every((r) => r.cumple);
    const listo = correoValido && contrasenaValida;

    function crearCuenta() {
        // Prueba temporal: después lo revisa tu API
        if (correo === 'marie@correo.com') {
            setError('Ya existe una cuenta con ese correo.');
            return;
        }
        setError('');
        console.log('Cuenta creada:', correo);
        // Día 7: router.replace('/ubicacion');
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Pressable style={styles.volver} onPress={() => router.back()}>
                <Ionicons name="chevron-back" size={26} color={colores.negro} />
            </Pressable>

            <View style={styles.formulario}>
                <Text style={styles.titulo}>Creá tu cuenta</Text>
                <Text style={styles.subtitulo}>La vas a usar para iniciar sesión con tu correo.</Text>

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

                <Text style={styles.etiqueta}>Contraseña</Text>
                <View style={styles.campoConIcono}>
                    <TextInput
                        style={styles.campoInterno}
                        value={contrasena}
                        onChangeText={setContrasena}
                        placeholder="Creá una contraseña"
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

                <View style={styles.requisitos}>
                    {requisitos.map((requisito) => (
                        <Requisito key={requisito.texto} texto={requisito.texto} cumple={requisito.cumple} />
                    ))}
                </View>

                {error !== '' && <Text style={styles.error}>{error}</Text>}
            </View>

            <View style={styles.pie}>
                <Boton texto="Crear cuenta" variante="rojo" onPress={crearCuenta} deshabilitado={!listo} />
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