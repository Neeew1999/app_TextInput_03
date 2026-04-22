import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from './styleSheet/estilos';

function Cabecalho() {
    return (
        <View style={estilos.cabecalho}>
            <Text style={estilos.cabSubtitulo}>Capítulo 06 - Componentes UI</Text>
            <Text style={estilos.cabTitulo}>Você conhece raças de cachorro?</Text>
        </View>
    );
}

export default Cabecalho;
