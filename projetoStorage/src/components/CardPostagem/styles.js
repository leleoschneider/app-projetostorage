import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: '#1E1E1E', 
        borderRadius: 12,
        marginVertical: 8,       
        marginHorizontal: 16,     
        padding: 15,
    },
    userInfoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
   
    userName: {
        color: '#E0E0E0',
        fontSize: 15,
        fontWeight: 'bold',
    },
    
    postImage: {
        width: '100%',
        aspectRatio: 16 / 9, 
      
        borderRadius: 8,
        marginBottom: 12,
        backgroundColor: '#333',
    },
   
    contentContainer: {
        marginBottom: 12,
    },
    postText: {
        color: '#FFFFFF',
        fontSize: 16,
        lineHeight: 23,
    },
    
    interactionBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#333333', 
    },
    likeButton: {
        flexDirection: 'row', 
        alignItems: 'center',
        paddingVertical: 5,    
        paddingRight: 10, 
    },

    likeIconLiked: {
        color: '#FF6347', 
    },
    likeIconNotLiked: {
        color: '#B0B0B0', 
    },
    likeCount: {
        color: '#B0B0B0',
        fontSize: 14,
        marginLeft: 5, 
    },
});

export default styles;