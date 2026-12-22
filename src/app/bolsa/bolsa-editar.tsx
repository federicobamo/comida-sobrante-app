import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    crearBolsa, editarBolsa, obtenerMisBolsas, obtenerMisNegocios, type DatosBolsa, type Negocio,
} from '../api/negocio';
import { Boton } from '../components/Boton';
import { Campo } from '../components/Campo';
import { colores } from '../theme/colores';
import { fuentes } from '../theme/fuentes';
import { formatearColones } from '../utils/formato';

function soloNumeros(texto: string): string {
    return texto.replace(/[^0-9]/g, '');
}

export default function BolsaEditar() {
    const { id } = useLocalSearchParams<{ id?: string }>();
    const editando = id !== undefined;

    const [negocios, setNegocios] = useState<Negocio[]>([]);
    const [negocioId, setNegocioId] = useState<number | null>(null);
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [valor, setValor] = useState('');
    const [precio, setPrecio] = useState('');
    const [cargando, setCargando] = useState(true);
    const [errorCarga, setErrorCarga] = useState('');
    const [errorForm, setErrorForm] = useState('');
    const [guardando, setGuardando] = useState(false);

    async function cargar() {
        setErrorCarga('');
        try {
            const [misNegocios, misBolsas] = await Promise.all([obtenerMisNegocios(), obtenerMisBolsas()]);
            setNegocios(misNegocios);
            if (editando) {
                const bolsa = misBolsas.find((b) => b.id === Number(id));
                if (bolsa === undefined) {
                    setErrorCarga('No encontramos esa bolsa.');
                    return;
                }
                setNegocioId(bolsa.negocio_id);
                setNombre(bolsa.nombre);
                setDescripcion(bolsa.descripcion ?? '');
                setValor(String(bolsa.valor_original));
                setPrecio(String(bolsa.precio));
            } else {
                setNegocioId(misNegocios[0]?.id ?? null);
            }
        } catch (e) {
            setErrorCarga(e instanceof Error ? e.message : 'No pudimos cargar tus datos.');
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargar();
    }, [id]);

    useEffect(() => {
        setErrorForm('');
    }, [negocioId, nombre, descripcion, valor, precio]);

    const valorNumero = Number(valor);
    const precioNumero = Number(precio);
    const descuento = valorNumero > 0 && precioNumero > 0 && precioNumero < valorNumero
        ? Math.round((1 - precioNumero / valorNumero) * 100)
        : null;

    function revisar(): string | null {
        if (negocioId === null) {
            return 'Elegí un negocio.';
        }
        if (nombre.trim().length < 3) {
            return 'El nombre necesita al menos 3 letras.';
        }
        if (valorNumero <= 0) {
            return 'Escribí cuánto vale la bolsa normalmente.';
        }
        if (precioNumero <= 0) {
            return 'Escribí el precio de la bolsa.';
        }
        if (precioNumero >= valorNumero) {
            return 'El precio tiene que ser menor que el valor original.';
        }
        return null;
    }

    async function guardar() {
        const problema = revisar();
        if (problema !== null || negocioId === null) {
            setErrorForm(problema ?? '');
            return;
        }
        const datos: DatosBolsa = {
            nombre: nombre.trim(),
            descripcion: descripcion.trim() === '' ? null : descripcion.trim(),
            valor_original: valorNumero,
            precio: precioNumero,
        };
        setGuardando(true);
        setErrorForm('');
        try {
            if (editando) {
                await editarBolsa(Number(id), datos);
            } else {
                await crearBolsa(negocioId, datos);
            }
            router.back();
        } catch (e) {
            setErrorForm(e instanceof Error ? e.message : 'No pudimos guardar. Intentá de nuevo.');
        } finally {
            setGuardando(false);
        }
    }

    function dibujarContenido() {
        if (cargando) {
            return (
                <View style={styles.estado}>
                    <ActivityIndicator color={colores.rojoMarca} />
                </View>
            );
        }
        if (errorCarga !== '') {
            return (
                <View style={styles.estado}>
                    <Text style={styles.textoEstado}>{errorCarga}</Text>
                    <Boton texto="Volver" variante="negro" onPress={() => router.back()} />
                </View>
            );
        }
        return (
            <ScrollView
                contentContainerStyle={styles.formulario}
                keyboardShouldPersistTaps="handled"
                automaticallyAdjustKeyboardInsets
                showsVerticalScrollIndicator={false}
            >
                {!editando && negocios.length > 1 && (
                    <View style={styles.grupo}>
                        <Text style={styles.etiqueta}>Negocio</Text>
                        <View style={styles.chips}>
                            {negocios.map((negocio) => {
                                const activo = negocio.id === negocioId;
                                return (
                                    <Pressable
                                        key={negocio.id}
                                        style={[styles.chip, activo && styles.chipActivo]}
                                        onPress={() => setNegocioId(negocio.id)}
                                    >
                                        <Text style={[styles.textoChip, activo && styles.textoChipActivo]}>
                                            {negocio.nombre}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>
                    </View>
                )}

                <Campo
                    etiqueta="Nombre"
                    value={nombre}
                    onChangeText={setNombre}
                    placeholder="Bolsa de pan dulce"
                    maxLength={100}
                />
                <Campo
                    etiqueta="Descripción"
                    ayuda="Opcional. Contale al cliente qué suele traer."
                    value={descripcion}
                    onChangeText={setDescripcion}
                    placeholder="Pan del día, empanadas y algo de repostería"
                    maxLength={300}
                    multiline
                />

                <View style={styles.fila}>
                    <View style={styles.mitad}>
                        <Campo
                            etiqueta="Valor original (₡)"
                            value={valor}
                            onChangeText={(texto) => setValor(soloNumeros(texto))}
                            placeholder="6000"
                            keyboardType="number-pad"
                        />
                    </View>
                    <View style={styles.mitad}>
                        <Campo
                            etiqueta="Precio en Filo (₡)"
                            value={precio}
                            onChangeText={(texto) => setPrecio(soloNumeros(texto))}
                            placeholder="2500"
                            keyboardType="number-pad"
                        />
                    </View>
                </View>

                <View style={styles.resumen}>
                    {descuento === null ? (
                        <Text style={styles.textoResumen}>
                            Escribí el valor y un precio menor para ver el descuento.
                        </Text>
                    ) : (
                        <Text style={styles.textoResumen}>
                            El cliente paga <Text style={styles.fuerte}>{formatearColones(precioNumero)}</Text> y
                            ahorra <Text style={styles.fuerte}>{descuento} %</Text>.
                        </Text>
                    )}
                </View>

                {editando && (
                    <Text style={styles.nota}>
                        El precio nuevo aplica a las reservas que vengan. Las que ya están hechas mantienen el
                        precio con el que se reservaron.
                    </Text>
                )}

                {errorForm !== '' && <Text style={styles.error}>{errorForm}</Text>}

                <Boton
                    texto={editando ? 'Guardar cambios' : 'Crear bolsa'}
                    variante="rojo"
                    icono="checkmark"
                    onPress={guardar}
                    cargando={guardando}
                />
            </ScrollView>
        );
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.encabezado}>
                <Pressable style={styles.volver} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={26} color={colores.negro} />
                </Pressable>
                <Text style={styles.titulo}>{editando ? 'Editar bolsa' : 'Nueva bolsa'}</Text>
            </View>

            {dibujarContenido()}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: colores.blanco,
        paddingHorizontal: 20,
    },
    encabezado: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 8,
    },
    volver: {
        width: 44,
        height: 44,
        justifyContent: 'center',
    },
    titulo: {
        fontFamily: fuentes.titulo,
        fontSize: 28,
        letterSpacing: -1.2,
        color: colores.negro,
    },
    formulario: {
        gap: 16,
        paddingBottom: 32,
    },
    grupo: {
        gap: 6,
    },
    etiqueta: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.negro,
    },
    chips: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        borderRadius: 999,
        borderWidth: 1,
        borderColor: colores.grisLinea,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    chipActivo: {
        backgroundColor: colores.negro,
        borderColor: colores.negro,
    },
    textoChip: {
        fontFamily: fuentes.textoSemi,
        fontSize: 13,
        color: colores.negro,
    },
    textoChipActivo: {
        color: colores.blanco,
    },
    fila: {
        flexDirection: 'row',
        gap: 12,
    },
    mitad: {
        flex: 1,
    },
    resumen: {
        backgroundColor: colores.verdeAhorroFondo,
        borderRadius: 14,
        padding: 14,
    },
    textoResumen: {
        fontFamily: fuentes.texto,
        fontSize: 14,
        lineHeight: 20,
        color: colores.verdeAhorro,
    },
    fuerte: {
        fontFamily: fuentes.textoBold,
    },
    nota: {
        fontFamily: fuentes.texto,
        fontSize: 13,
        lineHeight: 19,
        color: colores.grisTexto,
    },
    error: {
        fontFamily: fuentes.textoSemi,
        fontSize: 14,
        color: colores.rojoMarca,
    },
    estado: {
        paddingVertical: 40,
        gap: 16,
    },
    textoEstado: {
        fontFamily: fuentes.texto,
        fontSize: 15,
        lineHeight: 22,
        color: colores.grisTexto,
        textAlign: 'center',
    },
});
