import React from 'react';
import {Text, Button, TouchableOpacity, View, Image, StyleSheet, Linking} from 'react-native';

const App = () => {
  const style = {
    container: {

    }
  }

  const movies = () => (
    Linking.openURL('https://letterboxd.com/')
  )

  const music = () => (
    Linking.openURL('https://www.last.fm/')
  )
  
  const tvshows = () => (
    Linking.openURL('https://www.serializd.com/')
  )


  return(
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to Trackers</Text>
      
      <TouchableOpacity style={styles.fullButton} onPress={movies}>
      <Text style={styles.fullButtonText}>MOVIES</Text>
      </TouchableOpacity>
      <Image source={{uri: 'https://editorial.rottentomatoes.com/wp-content/uploads/2019/07/RT_300EssentialMovies_600x314.jpg?w=600'}} style={{width: 500, height: 180, alignSelf: 'center', margin: 10}} />
      
      <TouchableOpacity style={styles.fullButton} onPress={music}>
      <Text style={styles.fullButtonText}>MUSIC</Text>
</TouchableOpacity>
      <Image source={{uri: 'https://npr.brightspotcdn.com/legacy/wp-content/uploads/gallery-221013-mini-1.jpg'}} style={{width: 430, height: 180, alignSelf: 'center', margin: 10}} />
      
      <TouchableOpacity style={styles.fullButton} onPress={tvshows}>
      <Text style={styles.fullButtonText}>TV SHOWS</Text>
</TouchableOpacity>
      <Image source={{uri: 'https://blackstarnews.com/wp-content/uploads/2024/12/Top-10-Most-Popular-American-TV-Shows-of-All-Time.jpg'}} style={{width: 500, height: 180, alignSelf: 'center', margin: 10}} />
      
    </View>
  )


}

export default App;


const styles = StyleSheet.create({
  container: {
    flex: 1,  // used to make it full screeenn another method you can use height and width make it to 100%
    backgroundColor: "rgba(5, 5, 5, 0.68)",
    justifyContent:"center", //vertically
    alignItems:"center" // horizontally
  },
  //  you can add more than one object in a single sheet by separsting comma.
  text: {
    color: "red",
    fontSize: 20,
    fontWeight: "bold"
  },
  //  we can style our buttons using stylesheet like below

  
  fullButton: {
    width: "100%",
    backgroundColor: "red",
    padding: 10,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 30,
  },
  fullButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  }
});
