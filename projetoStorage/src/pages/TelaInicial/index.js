import React from 'react';
import { View, Text, Image, StyleSheet } from "react-native"; 
import styles from './styles';
import InputPassword from "../../components/InputPassword";
import Button from "../../components/Button";
import InputText from "../../components/InputText";

const logoImage = require('../../assets/storage-logo2.png');

export default function TelaInicial({navigation}){

    function abrir(){
        navigation.navigate("Feed");
    }

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Image
                    source={logoImage} 
                    style={styles.logoImagem}
                />
            </View>

            <InputText
                text="Login"
                placeholder="Digite seu login..."
            />
            <InputPassword
                text="Senha"
                placeholder="Digite sua senha..."
            />
            <Button
                title="Entrar"
                onPress={abrir}
            />
        </View>
    );
}