import { StyleSheet, Text, View, Image, Button, Alert } from 'react-native'
import React from 'react'

export default function App() {
  return (
    <View style={styles.container}>
      <Image 
        source={require('./assets/images.jpg')} 
        style={styles.photo} 
      />
      <Text style={styles.name}>Sir.Weerapat Pona</Text>
      <Text>Nickname: P · VC, Year 2</Text>
      <Text>Information Technology Department</Text>

      <Text>♥ Work out</Text>
      <Text>♥ Play games</Text>
      <Text>♥ Coding</Text>

      <Button 
        title='Hello' 
        onPress={() => Alert.alert('67!!')}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
  }
})