import { SafeAreaView, StatusBar, FlatList, StyleSheet } from "react-native"
import { ProductItem } from "../../../components/product-item"
import { getCategoryById } from "../../../services/category"
import { getProductsByCategory } from "../../../services/product"
import { router, Stack, useLocalSearchParams } from "expo-router"

const Screen = () => {
    // Pegando o ID da categoria
    const { id } = useLocalSearchParams()
    const categoryId = parseInt(id as string)

    const category = getCategoryById(categoryId)

    if(!category) return router.back()

    const productsByCategoryId = getProductsByCategory(categoryId)

    return(
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ title: category.title }} />
            <FlatList  
                style={styles.productsList}
                data={productsByCategoryId}
                renderItem={({ item }) => 
                    <ProductItem 
                        id={item.id}
                        idCategory={item.idCategory}
                        image={item.image}
                        title={item.title}
                        description={item.description}
                        price={item.price}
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
    productsList: {
        flex: 1,
        gap: 20,
        width: '100%',
        padding: 20
    }
})

export default Screen