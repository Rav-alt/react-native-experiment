import { createContext, useContext, useState, useEffect } from "react";
import { ScrollView ,View , Text, Button, FlatList , ActivityIndicator, SafeAreaView} from "react-native"
import { router, useRouter } from "expo-router";


const Post = () => {
    const [post, setPost] = useState();

    useEffect(() => {
    const loadData = async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const result = await response.json();
        setPost(result);
    };

    loadData();
}, []);
    return (
        <>
        <SafeAreaView style={{ flex: 1 }}>
            <FlatList
                data={post}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View>
                        {/* JSONPlaceholder posts use .title and .body */}
                        <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
                        <Text>{item.body}</Text>
                        <View style={{ height: 1, backgroundColor: "gray" }} /> 
                    </View>
                )}
            />
        </SafeAreaView>
        </>
    )
}

export default Post