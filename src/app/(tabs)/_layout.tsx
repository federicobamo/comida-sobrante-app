import { Ionicons } from '@expo/vector-icons';
import { Tabs, usePathname } from 'expo-router';
import { useEffect, useState } from 'react';
import { contarPedidosActivos } from '../../api/reservas';
import { colores } from '../../theme/colores';
import { fuentes } from '../../theme/fuentes';

export default function TabsLayout() {
    const ruta = usePathname();
    const [activas, setActivas] = useState(0);

    // Cada vez que cambia la pantalla (reservar, cancelar, volver) recontamos
    useEffect(() => {
        contarPedidosActivos()
            .then(setActivas)
            .catch(() => setActivas(0));
    }, [ruta]);

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colores.rojoMarca,
                tabBarInactiveTintColor: colores.grisTexto,
                tabBarLabelStyle: {
                    fontFamily: fuentes.textoSemi,
                    fontSize: 11,
                },
                tabBarStyle: {
                    backgroundColor: colores.blanco,
                    borderTopColor: colores.grisLinea,
                },
            }}
        >
            <Tabs.Screen
                name="inicio"
                options={{
                    title: 'Descubrir',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons
                            name={focused ? 'compass' : 'compass-outline'}
                            size={size}
                            color={focused ? colores.rojoMarca : colores.grisTexto}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="pedidos"
                options={{
                    title: 'Pedidos',
                    tabBarBadge: activas > 0 ? activas : undefined,
                    tabBarBadgeStyle: {
                        backgroundColor: colores.rojoMarca,
                        fontFamily: fuentes.textoSemi,
                        fontSize: 11,
                    },
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons
                            name={focused ? 'receipt' : 'receipt-outline'}
                            size={size}
                            color={focused ? colores.rojoMarca : colores.grisTexto}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="favoritos"
                options={{
                    title: 'Favoritos',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons
                            name={focused ? 'heart' : 'heart-outline'}
                            size={size}
                            color={focused ? colores.rojoMarca : colores.grisTexto}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="perfil"
                options={{
                    title: 'Perfil',
                    tabBarIcon: ({ focused, size }) => (
                        <Ionicons
                            name={focused ? 'person' : 'person-outline'}
                            size={size}
                            color={focused ? colores.rojoMarca : colores.grisTexto}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}
