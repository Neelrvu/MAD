import React from 'react';
import { Button, Image, Text, TouchableOpacity, View, Pressable, Alert ,StyleSheet  } from "react-native";

const App = () => {
  const style = {
    container: {
       
    }
  }

  return (
    <View style={styles.container}> 
      <Text style={[styles.text]}>Hello World</Text>
      <Text style={[styles.text]}>Welcome to React Native</Text>
      <Image source={{ uri: "https://jdoutstanding.com/wp-content/uploads/2024/05/react-native-logo.png" }} style={{ width: 200, height: 200 }} />
      
        <Button title="Click Me" onPress={() => Alert.alert("You Clicked Me")} />
  
      
      <TouchableOpacity
      onPress={() => Alert.alert("You Clicked Me")}
      
      > <Text>Me Touchable </Text>  </TouchableOpacity> 
      <Pressable 
      onLongPress={() => Alert.alert("You Long Pressed Me")}
      > <Text> Me Pressable </Text>  </Pressable>
      

    </View>

    
  )
}



export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,  // used to make it full screeenn another method you can use height and width make it to 100%
    backgroundColor: "rgb(145, 195, 246)",
    justifyContent:"center", //vertically
    alignItems:"center" // horizontally
  },
  //  you can add more than one object in a single sheet by separsting comma.
  text: {
    color: "blue",
    fontSize: 20,
    fontWeight: "condensed"
  },
  //  we can style our buttons using stylesheet like below
  button: {
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#00ff6a",
    height: 50,
    width: 100,
    margin: 20,
    alignSelf: "center" // it will align a single item
  },
  btnTxt: {
    color: "white",
    fontWeight: 600,
  }
});
