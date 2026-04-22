import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from './styleSheet/estilos';

function Rodape() {
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const ano = hoje.getFullYear();
    const data = `${dia}/${mes}/${ano}`;

    return (
        <View style={estilos.rodape}>
            <Text style={estilos.rodapeTexto}>New Cleiton</Text>
            <Text style={estilos.rodapeTexto}>{data}</Text>
        </View>
    );
}

export default Rodape;
