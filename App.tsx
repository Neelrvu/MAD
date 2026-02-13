import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const theme = darkMode
    ? { bg: '#000', card: '#222', text: '#fff', button: '#444' }
    : { bg: '#f2f2f2', card: '#fff', text: '#000', button: '#ddd' };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      
     
      <View style={[styles.screen, { backgroundColor: theme.bg }]}>

        
        <Pressable
          style={[styles.button, { backgroundColor: theme.button }]}
          onPress={() => setDarkMode(!darkMode)}
        >
          <Text style={{ color: theme.text }}>
            Toggle {darkMode ? "Light" : "Dark"} Mode
          </Text>
        </Pressable>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={{ color: theme.text }}>Neel</Text>
        </View>

        <ScrollView
          horizontal
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.box1} />
          <View style={styles.box2} />
          <View style={styles.box3} />
          <View style={styles.box1} />
          <View style={styles.box2} />
          <View style={styles.box3} />
          <View style={styles.box1} />
          <View style={styles.box2} />
          <View style={styles.box3} />
        </ScrollView>

      </View>

      
      <View style={{ backgroundColor: "black", padding: 10 }}>
        <Text style={{ color: "white" }}>helowwww</Text>
      </View>

    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({

  screen: {
    flex: 1,
    padding: 10,
    gap: 20,
  },

  scrollContent: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },

  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
  },

  box1: {
    width: 100,
    height: 100,
    borderRadius: 100,
    backgroundColor: 'red',
  },

  box2: {
    width: 100,
    height: 100,
    borderRadius: 100,
    backgroundColor: 'green',
  },

  box3: {
    width: 100,
    height: 100,
    borderRadius: 100,
    backgroundColor: 'blue',
  },

  card: {
    width: 100,
    height: 100,
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
  }

});
