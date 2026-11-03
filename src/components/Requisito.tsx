import { Ionicons } from "@expo/vector-icons";
import {StyleSheet, Text, View} from "react-native";
import {colores } from '../theme/colores'
import  {fuentes} from '../theme/fuentes'

type RequisitoProps = {
    texto: string;
    cumple: boolean;
};

export function Requisito ({ texto, cumple}: RequisitoProps) {
    return (
      <View style={styles.fila}>
        <Ionicons name={cumple ? 'checkmark-circle' : 'ellipse-outline'} size={20} color ={cumple ? colores.negro : colores.grisTexto}/>
        <Text style = {[styles.texto, cumple && styles.textoCumple]}>{texto}</Text>
      </View>

    );
}

const styles = StyleSheet.create({
    fila: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    texto: {
        fontFamily: fuentes.texto,
        fontSize: 14,
        color: colores.grisTexto,
    },

    textoCumple: {
        color: colores.negro,
    },
});