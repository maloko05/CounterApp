import React, { useEffect, useState, useRef } from 'react';
import { Animated, Text, View, StyleSheet, ActivityIndicator, TextInput, FlatList, TouchableOpacity, Alert,} from 'react-native';

const PRICE_WIDTH = 160;

export default function HomeScreen() {

  const [trackedCoins, setTrackedCoins] = useState([
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc', price: null },
    { id: 'ethereum', name: 'Ethereum', symbol: 'eth', price: null },
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const [allCoins, setAllCoins] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [suggestions, setSuggestions] = useState([]);


  const fadeAnim = useRef(new Animated.Value(0)).current;


  useEffect(() => {
    const fetchCoinsList = async () => {
      try {
        const response = await fetch('https://api.coingecko.com/api/v3/coins/list');
        const data = await response.json();
        setAllCoins(data);
      } catch (err) {
        console.warn('Ошибка загрузки списка монет', err);
      }
    };
    fetchCoinsList();
  }, []);

  const fetchPricesForIds = async (ids) => {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(',')}&vs_currencies=usd`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (err) {
      console.warn('Ошибка при запросе цен:', err);
      return {};
    }
  };

  useEffect(() => {
    const loadInitialPrices = async () => {
      try {
        setLoading(true);
        const prices = await fetchPricesForIds(['bitcoin', 'ethereum']);
        setTrackedCoins(prev =>
          prev.map(coin => ({
            ...coin,
            price: prices[coin.id]?.usd ?? null,
          }))
        );
        setError(null);
      } catch (err) {
        setError('Ошибка загрузки цен');
      } finally {
        setLoading(false);
      }
    };
    loadInitialPrices();
  }, []);

  useEffect(() => {
    if (searchText.length < 2) {
      setSuggestions([]);
      return;
    }
    const trackedIds = new Set(trackedCoins.map(c => c.id));
    const filtered = allCoins
      .filter(coin =>
        !trackedIds.has(coin.id) &&
        (coin.name.toLowerCase().includes(searchText.toLowerCase()) ||
         coin.symbol.toLowerCase().includes(searchText.toLowerCase()))
      )
      .slice(0, 10);
    setSuggestions(filtered);
  }, [searchText, allCoins, trackedCoins]);

  const handleSelectCoin = async (coin) => {
    setSearchText('');
    setSuggestions([]);

    const currentIds = trackedCoins.map(c => c.id);
    const allIds = [...currentIds, coin.id];

    try {
      setLoading(true);
      const prices = await fetchPricesForIds(allIds);

      setTrackedCoins(prev => {
        const updated = prev.map(c => ({
          ...c,
          price: prices[c.id]?.usd ?? c.price, 
        }));

        const alreadyExists = updated.some(c => c.id === coin.id);
        if (!alreadyExists) {
          updated.push({
            id: coin.id,
            name: coin.name,
            symbol: coin.symbol,
            price: prices[coin.id]?.usd ?? null,
          });
        }
        return updated;
      });

      setError(null);
    } catch (err) {
      console.warn('Ошибка загрузки цены для выбранной монеты:', err);

    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: false,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

  const bgColor = fadeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#a8ede0', '#fed6e3'],
  });

  const renderCoinRow = ({ item }) => (
    <TouchableOpacity
      style={styles.priceRow}
      onPress={() =>
        Alert.alert(
          item.name,
          `Символ: ${item.symbol.toUpperCase()}\nЦена: $${item.price ?? 'не доступна'} USD`
        )
      }
      activeOpacity={0.6}
    >

      <Text style={styles.cryptoName} numberOfLines={2}>
        {item.name} ({item.symbol.toUpperCase()})
      </Text>

    
      <Text style={styles.price} numberOfLines={1}>
        {item.price ? `$${item.price} USD` : 'Цена не доступна'}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Animated.View style={[styles.container, { backgroundColor: bgColor }]}>
   
      <View style={styles.content}>
   
        <Text style={styles.welcome}>Добро пожаловать!</Text>

        <View style={styles.searchSection}>
          <Text style={styles.searchTitle}>Добавить криптовалюту</Text>
          <TextInput
            style={styles.input}
            placeholder="Введите название или символ"
            value={searchText}
            onChangeText={setSearchText}
          />
          {suggestions.length > 0 && (
            <FlatList
              style={styles.suggestionsList}
              data={suggestions}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.suggestionItem}
                  onPress={() => handleSelectCoin(item)}
                >
                  <Text style={styles.suggestionText}>
                    {item.name} ({item.symbol.toUpperCase()})
                  </Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>

 
        <Text style={styles.cardTitle}>Отслеживаемые курсы</Text>


        {loading ? (
          <ActivityIndicator size="large" color="#000000" />
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : (
          <FlatList
            data={trackedCoins}
            keyExtractor={(item) => item.id}
            renderItem={renderCoinRow}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingBottom: 0,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#ffffff',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  searchSection: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  searchTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  suggestionsList: {
    maxHeight: 200,
    marginTop: 5,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  suggestionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  suggestionText: {
    fontSize: 14,
    color: '#333',
  },
  cardTitle: {
    fontSize: 18,
    color: '#333',
    marginBottom: 15,
    fontWeight: '600',
    textAlign: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingVertical: 5,
    borderRadius: 5,
  },
  listContent: {
    paddingBottom: 20,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#ffffff', 
    borderRadius: 8,
    marginBottom: 6,            
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  cryptoName: {
    fontSize: 16,
    color: '#555',
    flex: 1,
    marginRight: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ecc71',
    width: PRICE_WIDTH,
    textAlign: 'right',
  },
  error: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
});