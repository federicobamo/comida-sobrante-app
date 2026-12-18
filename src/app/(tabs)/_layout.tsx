import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { colores } from '../../theme/colores';
import { fuentes } from '../../theme/fuentes';

export default function TabsLayout() {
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
