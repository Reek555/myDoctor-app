import { StyleSheet, Text, TextInput, View, CheckBox, Button, Alert, FlatList, ImageBackground, Pressable} from 'react-native';
import axios from "axios"
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';
import BASE_URL from '../config/urls';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';







function Home ({navigation}) {

    const [loaded, error] = useFonts({
      'Cairo': require('../assets/fonts/Cairo-VariableFont_slnt,wght.ttf'),
    });

    const [isIn, setIn] = useState(false)

    useEffect( ()=> { 

      async function getToken( ){
        const token = await AsyncStorage.getItem("token")
        axios.get(`${BASE_URL}/me`,
        {
          headers: {
            "Authorization": token
          }
        }
        ).then (
          res => setIn (true)
        ).catch (
          err => null
        )
  
      }
      getToken()

    }, []) 


/*     async function getToken( ){
      const token = await AsyncStorage.getItem("token")
      axios.get(`${BASE_URL}/me`,
      {
        headers: {
          "Authorization": token
        }
      }
      ).then (
        res => setIn (true)
      )

    }
    getToken()
     */
    return (
      
      <ImageBackground style = {styles.image} source={require("../assets/stethoscope-with-blurred-clipboard.jpg")}>
          <View style = {{flex: 1, justifyContent: "center", alignItems: "center", gap: 27}}>
            <Text style = {styles.text}>أهلاً بك في تطبيق طبيبي</Text>
            <Text style = {styles.subText}>منصة لتسهيل البحث عن الأخصائي الذي تريده</Text>
              
            { isIn?
            <View style  ={{gap: 5, width: '100%'}}>          
              <Button title = "الحساب" onPress = {() => navigation.push("userProfile")} style = {styles.button} ></Button>
              <Button title = "قائمة الأطباء" onPress = {() => navigation.navigate("DoctorsList")} style = {styles.button}></Button>
            </View>
            :
            <View style  ={{gap: 5, width: '100%'}}>
             <Pressable style={styles.button} onPress = {() => navigation.navigate("Register")}>
                <Text style={styles.btnText}>إنشاء حساب</Text>
                <Ionicons name="person-add-sharp" size={22} color="white" />             
             </Pressable>  
             <Pressable style={styles.button} onPress = {() => navigation.navigate("logIn")}>
                <Text style={styles.btnText} >تسجيل الدخول</Text>
                <Ionicons name="log-in" size={24} color="white" />
              </Pressable>  
            </View>}
          </View>
          
      </ImageBackground>
  
    )
  }

const styles = StyleSheet.create({
  image: {
    flex: 1,
    width:"100%", 
    height: "100%"
  }, 
  button: {
    width: '80%', 
    margin: 'auto', 
    backgroundColor: '#52415a', 
    padding: 10, 

    flexDirection: 'row',      // Places icon and text side-by-side
    alignItems: 'center',      // Vertically centers icon and text
    justifyContent: 'center',
    gap: 8, 
    }, 
  btnText:  {
    color: 'white', 
    textAlign: 'center', 
    fontFamily: 'Cairo'
  }, 
  text: {
    fontFamily: "Cairo", 
    fontWeight: 600, 
    padding: 27,
    width: '80%', 
    textAlign: 'center',
    fontSize: 33
    }, 
  subText: {
      width: '80%',
      textAlign: 'center',
      fontFamily: 'Cairo', 
      marginBottom: 23
    }
}) 


  export default Home; 