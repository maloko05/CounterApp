import React from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';
// import { Ionicons } from '@expo/vector-icons'; // если используем иконки

// Данные товаров с твоими позициями
const products = [
  { 
    id: '1', 
    name: '1С: ERP', 
    price: 662000, 
    article: 'ART-ERP-001', 
    // icon: 'cube', // для иконки
    image: require('../assets/1c-erp.png') // если добавишь картинку
  },
  { 
    id: '2', 
    name: '1С:Бухгалтерия 8. Базовая версия. Коробочная поставка', 
    price: 7300, 
    article: 'ART-BUH-001',
    // icon: 'document-text',
    image: require('../assets/1c-buh.png')
  },
  { 
    id: '3', 
    name: '1С:Управление торговлей ПРОФ 8. Электронная поставка', 
    price: 34800, 
    article: 'ART-UT-001',
    // icon: 'cart',
    image: require('../assets/1c-ut.png')
  },
  { 
    id: '4', 
    name: '1С:Управление нашей фирмой 8 на 5 пользователей. Электронная поставка', 
    price: 49000, 
    article: 'ART-UNF-001',
    // icon: 'people',
    image: require('../assets/1c-unf.png')
  },
  { 
    id: '5', 
    name: '1С:Документооборот 8 КОРП. Коробочная поставка', 
    price: 286500, 
    article: 'ART-DO-001',
    // icon: 'folder',
    image: require('../assets/1c-do.png')
  },
  { 
    id: '6', 
    name: '1С:Предприятие 8 ПРОФ. Клиентская лицензия на 10 рабочих мест. Электронная поставка', 
    price: 27650, 
    article: 'ART-LIC-001',
    // icon: 'key',
    image: require('../assets/1c-lic.png')
  },
];

export default function ProductsScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* Если используем локальные картинки: */}
      <Image source={item.image} style={styles.image} />
      {/* Если используем иконки: */}
      {/* <Ionicons name={item.icon} size={50} color="#333" /> */}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.article}>Арт: {item.article}</Text>
        <Text style={styles.price}>{item.price.toLocaleString('ru-RU')} руб.</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 10,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  image: {
    width: 50,
    height: 50,
    marginRight: 15,
    resizeMode: 'contain',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  article: {
    fontSize: 14,
    color: '#666',
    marginVertical: 4,
  },
  price: {
    fontSize: 16,
    color: 'green',
    fontWeight: '600',
  },
});