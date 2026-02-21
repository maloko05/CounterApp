import React, { useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, Dimensions, Modal,} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProductModal from '../components/ProductModal';

const products = [
  {
    id: '1',
    name: '1С:ERP',
    price: '662 000',
    article: 'ART-ERP-001',
    image: require('../assets/1c-erp.png'),
    description: 'Управление крупным предприятием. Полный функционал для автоматизации.',
  },
  {
    id: '2',
    name: '1С:Бухгалтерия 8. Базовая версия',
    price: '7 300',
    article: 'ART-BUH-001',
    image: require('../assets/1c-buh.png'),
    description: 'Коробочная поставка. Ведение бухгалтерского и налогового учёта.',
  },
  {
    id: '3',
    name: '1С:Управление торговлей ПРОФ',
    price: '34 800',
    article: 'ART-UT-001',
    image: require('../assets/1c-ut.png'),
    description: 'Электронная поставка. Автоматизация торговых операций.',
  },
  {
    id: '4',
    name: '1С:Управление нашей фирмой',
    price: '49 000',
    article: 'ART-UNF-001',
    image: require('../assets/1c-unf.png'),
    description: 'На 5 пользователей. Электронная поставка. Для малого бизнеса.',
  },
  {
    id: '5',
    name: '1С:Документооборот 8 КОРП',
    price: '286 500',
    article: 'ART-DO-001',
    image: require('../assets/1c-do.png'),
    description: 'Коробочная поставка. Полноценный документооборот предприятия.',
  },
  {
    id: '6',
    name: '1С:Предприятие 8 ПРОФ. Клиентская лицензия',
    price: '27 650',
    article: 'ART-LIC-001',
    image: require('../assets/1c-lic.png'),
    description: 'Электронная поставка. Лицензия на 10 рабочих мест.',
  },
];

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - 30) / 2;

export default function ProductsScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [numColumns, setNumColumns] = useState(1);        
  const [menuVisible, setMenuVisible] = useState(false); 

  const openModal = (product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedProduct(null);
  };

  const selectColumns = (value) => {
    setNumColumns(value);
    setMenuVisible(false);
  };

  const renderItem = ({ item }) => {
    const isTwoColumns = numColumns === 2;

    return (
      <TouchableOpacity
        style={[isTwoColumns ? styles.cardTwoColumns : styles.card]}
        onPress={() => openModal(item)}
        activeOpacity={0.7}
      >
        <Image
          source={item.image}
          style={isTwoColumns ? styles.imageTwoColumns : styles.image}
          resizeMode="cover"
        />
        <View style={[styles.info, isTwoColumns && styles.infoCenter]}>
          <Text
            style={[styles.name, isTwoColumns && styles.textCenter]}
            numberOfLines={isTwoColumns ? 2 : 1}
          >
            {item.name}
          </Text>
          <Text
            style={[styles.article, isTwoColumns && styles.textCenter]}
            numberOfLines={1}
          >
            Арт: {item.article}
          </Text>
          <Text style={[styles.price, isTwoColumns && styles.textCenter]}>
            {item.price} ₽
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Товары</Text>
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Ionicons name="ellipsis-vertical" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.menuContainer}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => selectColumns(1)}
            >
            <Text style={styles.menuItemText}>1 колонка</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => selectColumns(2)}
            >
            <Text style={styles.menuItemText}>2 колонки</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <FlatList
        key={numColumns}
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={numColumns}
        contentContainerStyle={styles.list}
        columnWrapperStyle={numColumns === 2 ? styles.columnWrapper : undefined}
        showsVerticalScrollIndicator={false}
      />

      <ProductModal
        visible={modalVisible}
        product={selectedProduct}
        onClose={closeModal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-start', 
    alignItems: 'flex-end',     
    paddingTop: 60,             
    paddingRight: 16,
  },
  menuContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    width: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuItemText: {
    fontSize: 16,
    textAlign: 'center',
  },

  list: {
    padding: 10,
  },
  columnWrapper: {
    justifyContent: 'space-between',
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
  },
  info: {
    flex: 1,
    alignItems: 'flex-start',
  },

  cardTwoColumns: {
    width: ITEM_WIDTH,
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  imageTwoColumns: {
    width: 80,
    height: 80,
    marginBottom: 8,
  },
  infoCenter: {
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  article: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: 'green',
    fontWeight: '600',
  },
  textCenter: {
    textAlign: 'center',
  },
});