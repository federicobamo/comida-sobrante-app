import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton } from '../components/Boton';
import { CampoContrasena } from '../components/CampoContrasena';
import { Requisito } from '../components/Requisito';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
import { revisarContrasena } from '../utils/contrasena';

export default function NuevaContrasena() {
    const [contrasena, setContrasena] = useState('');
    const [confirmacion, setConfirmacion] = useState('');

    const reglas = revisarContrasena(contrasena);
    const coinciden = confirmacion !== '' && confirmacion === contrasena;
    const listo = reglas.every((r) => r.cumple) && coinciden;

    function cambiarContrasena() {
        // Prueba temporal: después la guarda tu API
        console.log('Contraseña cambiada');
        router.dismissTo('/iniciar-sesion');
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Pressable style={styles.volver} onPress={() => router.back()}>
                <Ionicons name="chevron-back" size={26} color={colores.negro} />
            </Pressable>

            <View style={styles.formulario}>
                <Text style={styles.titulo}>Creá una contraseña nueva</Text>
                <Text style={styles.subtitulo}>Tiene que ser distinta a la anterior.</Text>

                <CampoContrasena
                    etiqueta="Nueva contraseña"
                    valor={contrasena}
                    onCambio={setContrasena}
                    placeholder="Creá una contraseña"
                />
                <CampoContrasena
                    etiqueta="Confirmar contraseña"
                    valor={confirmacion}
                    onCambio={setConfirmacion}
                    placeholder="Repetila"
                />

                <View style={styles.requisitos}>
                    {reglas.map((regla) => (
                        <Requisito key={regla.texto} texto={regla.texto} cumple={regla.cumple} />
                    ))}
                    <Requisito texto="Las dos contraseñas coinciden" cumple={coinciden} />
                </View>
            </View>

            <View style={styles.pie}>
                <Boton texto="Cambiar contraseña" variante="rojo" onPress={cambiarContrasena} deshabilitado={!listo} />
                <Text style={styles.nota}>Vamos a cerrar tu sesión en otros teléfonos.</Text>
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
        letterSpacing: -1.9,
        color: colores.negro,
    },
    subtitulo: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
        marginTop: 8,
    },
    requisitos: {
        marginTop: 16,
        gap: 10,
    },
    pie: {
        gap: 10,
        paddingBottom: 16,
    },
    nota: {
        fontFamily: fuentes.texto,
        fontSize: 12,
        color: colores.grisTexto,
        textAlign: 'center',
    },
});