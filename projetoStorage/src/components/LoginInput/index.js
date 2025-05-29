import { View, TextInput } from "react-native";
import styles from './styles';


export default function LoginInput ({onChangeText, value}){
    return(
        <View style={styles.container}>
        <TextInput value={value} onChangeText={onChangeText} style={styles.input}/>
        </View>
    );
}