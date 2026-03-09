import { Stack } from "expo-router"

const CategoriesLayout = () => {
    return(
        <Stack>
            <Stack.Screen 
                name="list" 
                options={{ title: 'Categorias' }}
            />
        </Stack>
    )
}

export default CategoriesLayout