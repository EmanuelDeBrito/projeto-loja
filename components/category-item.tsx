import { View, Text, Pressable, Image, StyleSheet } from "react-native"
import { CategoryType } from "../types/category"
import { router } from "expo-router"

type Props = CategoryType

export const CategoryItem = ({ id, title, cover }: Props) => {
    const handlePressButton = () => {
        router.push(`/categories/${id}`)
    }
    
    return(
        <Pressable
            style={styles.container}
            onPress={handlePressButton}
        >
            <Image 
                style={styles.categoryImage}
                source={{ uri: cover }}
                resizeMode="cover"
            />
            <View style={styles.categoryBackground}>
                <Text style={styles.categoryTitle}>{title}</Text>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#333',
        borderRadius: 10
    },
    categoryImage: {
        width: '100%',
        height: 150,
        borderRadius: 10
    },
    categoryBackground: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 150,
        marginTop: -150,
        backgroundColor: '#000',
        opacity: 0.5,
        borderRadius: 10
    },
    categoryTitle: {
        color: '#FFF',
        fontSize: 24
    }
})