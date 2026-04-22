import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableHighlight } from 'react-native';
import { estilos } from './styleSheet/estilos';

const cachorros = [
    { id: 1, nome: 'Golden',     imagem: require('../img/golden.png') },
    { id: 2, nome: 'Labrador',   imagem: require('../img/labrador.jpeg') },
    { id: 3, nome: 'Poodle',     imagem: require('../img/poodle.png') },
    { id: 4, nome: 'Husky',      imagem: require('../img/husky.png') },
    { id: 5, nome: 'Beagle',     imagem: require('../img/beagle.png') },
    { id: 6, nome: 'Pug',        imagem: require('../img/pug.png') },
    { id: 7, nome: 'Dalmata',    imagem: require('../img/dalmata.png') },
    { id: 8, nome: 'Shih-Tzu',   imagem: require('../img/shihtzu.png') },
];

function Conteudo() {
    const [indice, setIndice] = useState(Math.floor(Math.random() * cachorros.length));
    const [texto, setTexto] = useState('');
    const [mensagem, setMensagem] = useState('');

    function verificar() {
        if (texto.trim().toLowerCase() === cachorros[indice].nome.toLowerCase()) {
            setMensagem('Acertou!');
        } else {
            setMensagem('Errou! Tente novamente.');
        }
    }

    function proximo() {
        const novoIndice = (indice + 1) % cachorros.length;
        setIndice(novoIndice);
        setTexto('');
        setMensagem('');
    }

    return (
        <View style={estilos.conteudo}>
            <Text style={estilos.titulo}>Acerte a Raça</Text>

            <View style={estilos.imagemContainer}>
                <Image source={cachorros[indice].imagem} style={estilos.imagem} />
            </View>

            <TextInput
                style={estilos.input}
                placeholder="Digite o nome da raça"
                value={texto}
                onChangeText={setTexto}
            />

            <TouchableHighlight
                style={estilos.botaoVerificar}
                onPress={verificar}
                underlayColor="#1a6b1a"
            >
                <Text style={estilos.textoBotao}>Verificar</Text>
            </TouchableHighlight>

            {mensagem !== '' && <Text style={estilos.mensagem}>{mensagem}</Text>}

            <TouchableHighlight
                style={estilos.botaoProximo}
                onPress={proximo}
                underlayColor="#2a4aaa"
            >
                <Text style={estilos.textoBotao}>Próximo</Text>
            </TouchableHighlight>
        </View>
    );
}

export default Conteudo;
