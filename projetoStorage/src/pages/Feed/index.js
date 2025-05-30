import React from 'react';
import { View, Text, TextInput, FlatList, TouchableWithoutFeedback, Keyboard } from 'react-native';
import Button from '../../components/Button';
import CardPostagem from '../../components/CardPostagem';
import styles from './styles';

const MOCKED_POSTS = [
    {
        id: '1',
        user: 'Ana Banana',
        text: 'Olha que paisagem incrível! Adorei essa viagem. ☀️',
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFuZHNjYXBlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60',
        likes: 15,
        isLiked: false,
    },
    {
        id: '2',
        user: 'Carlos Silva',
        text: 'Meu novo setup de home office! Produtividade a mil! 💻☕️ #dev #homeoffice',
        imageUrl: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFwdG9wJTIwZGVza3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
        likes: 32,
        isLiked: true,
    },
    {
        id: '3',
        user: 'Você Mesmo',
        text: 'Acabei de fazer um bolo de chocolate delicioso! 🍰 Quem quer um pedaço?',
        imageUrl: null,
        likes: 5,
        isLiked: false,
    },
];


export default function Feed({ navigation }) {

    const renderItem = ({ item }) => (
        <CardPostagem
            user={item.user}
            text={item.text}
            imageUrl={item.imageUrl}
            likes={item.likes}
            isLiked={item.isLiked}
        />
    );

    return (
        <TouchableWithoutFeedback>
            <View style={styles.screenContainer}>
                <View style={styles.criarPost}>
                    <Text style={styles.postTitulo}>Nova Postagem</Text>
                    <TextInput
                        style={styles.textoPost}
                        placeholder="O que você está pensando?"
                        placeholderTextColor="#888"
                    />
                    <Button
                        title="Postar"
                    />
                </View>


                <FlatList
                    data={MOCKED_POSTS} 
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    style={styles.listaFeed}
                    ListEmptyComponent={<Text style={styles.feedVazio}>Ainda não há postagens.</Text>}
                />
            </View>
        </TouchableWithoutFeedback>
    );
}