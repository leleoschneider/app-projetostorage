import { View, Text } from "react-native";
import styles from './styles';
import InputPassword from "../../components/InputPassword";
import { Button } from "../../components/Button";
import InputText from "../../components/InputText";


export default function Home({navigation}){

    function abrir(){
        navigation.navigate("Lista")
    }

    return (
        <View style={styles.container}>
            <InputText
            text= "Login"
            placeholder= "Digite seu login..."
            />
            <InputPassword
            text= "Senha"
            placeholder="Digite sua senha..."/>

            
        </View>
    );
}
