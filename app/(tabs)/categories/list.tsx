import { StatusBar, SafeAreaView, View, Text, Pressable, Image, StyleSheet, FlatList } from "react-native"
import { getAllCategories } from "../../../services/category"

const Screen = () => {
    const categories = getAllCategories()

    return(
        <SafeAreaView style={styles.container}>
            <FlatList 
                data={categories}
                renderItem={({ item }) => 
                    <CategoryItem 
                        id={item.id}
                        title={item.title}
                        cover={item.cover}
                    />
                }
                keyExtractor={item => item.id.toString()}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: StatusBar.currentHeight || 0
    },
    categoriesList: {
        flex: 1,
        gap: 20,
        width: '100%',
        padding: 20
    }
})

export default Screen