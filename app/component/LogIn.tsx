import { createContext, useContext, useState, useEffect } from "react";
import { ScrollView ,View , Text, Button, FlatList } from "react-native"
import { router, useRouter } from "expo-router";

const Login = () => {
    return (
        <>
        <View>
            <Button title="User"
            onPress={() => router.push('/component/User')}/>

            <Button title="Post"
            onPress={() => router.push('/component/Post')}/>

            <Button title="Use State!!"
            onPress={() => router.push('/component/Mood')}/>
        </View>
        </>
    )
}

export default Login;