import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather as Icon } from '@expo/vector-icons';
import styles from './styles'; 


export default function CardPostagem({ user, text, imageUrl, likes, isLiked, onLikePress }) {

    return (
        <View style={styles.cardContainer}>
            {user && (
                <View style={styles.userInfoContainer}>
                    <Text style={styles.userName}>{user}</Text>
                </View>
            )}

            {imageUrl && (
                <Image
                    source={{ uri: imageUrl }}
                    style={styles.postImage}
                    resizeMode="cover" 
                />
            )}


            <View style={styles.contentContainer}>
                <Text style={styles.postText}>{text}</Text>
            </View>

            <View style={styles.interactionBar}>
                <TouchableOpacity onPress={onLikePress} style={styles.likeButton}>
                    <Icon
                        name={isLiked ? "heart" : "heart"}                      
                        size={24}
                        style={[styles.likeIcon, isLiked ? styles.likeIconLiked : styles.likeIconNotLiked]}
                    />
                </TouchableOpacity>
                <Text style={styles.likeCount}>{likes} {likes === 1 ? 'curtida' : 'curtidas'}</Text>
            </View>
        </View>
    );
}