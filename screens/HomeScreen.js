import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function HomeScreen() {
  const [btcPrice, setBtcPrice] = useState(null);
  const [ethPrice, setEthPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCryptoPrices = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd'
        );
        const data = await response.json();
        setBtcPrice(data.bitcoin.usd);
        setEthPrice(data.ethereum.usd);
      } catch (err) {
        setError('Не удалось загрузить курсы');
      } finally {
        setLoading(false);
      }
    };

    fetchCryptoPrices();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Добро пожаловать!</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Курсы криптовалют</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#0000ff" />
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : (
          <View style={styles.pricesContainer}>
            <View style={styles.priceRow}>
              <Text style={styles.cryptoName}>Bitcoin</Text>
              <Text style={styles.price}>${btcPrice} USD</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.cryptoName}>Ethereum</Text>
              <Text style={styles.price}>${ethPrice} USD</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 18,
    color: '#333',
    marginBottom: 15,
    fontWeight: '600',
  },
  pricesContainer: {
    width: '100%',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cryptoName: {
    fontSize: 16,
    color: '#555',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  error: {
    fontSize: 16,
    color: 'red',
  },
});