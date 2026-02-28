import React, { useState, useEffect } from 'react'; 
import { View, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  
  useEffect(() => { count % 2 === 0 && console.log(count);}, [count]);

  return (
    <View style={styles.container}>
      <Text style={styles.counter}>{count}</Text>
      {count % 2 === 0 && <Text style={styles.hello}>HELLO WORLD</Text>}
      <View style={styles.buttonContainer}>
        <Button title="-" onPress={() => setCount(count - 1)} disabled={count === 0} />
        <Button title="+" onPress={() => {const next = count + 1; setCount(next > 9 ? 0 : next);}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counter: {
    fontSize: 80,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  hello: {
    fontSize: 30,
    color: 'red',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '60%',
    justifyContent: 'space-around',
  },
});