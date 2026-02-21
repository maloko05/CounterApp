import React from 'react';
import { Modal, View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProductModal = ({ visible, product, onClose }) => {
  if (!product) return null; 

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={30} color="#300" />
          </TouchableOpacity>

          <Image source={product.image} style={styles.modalImage} resizeMode="contain" />

          <Text style={styles.modalTitle}>{product.name}</Text>

          <Text style={styles.modalArticle}>Артикул: {product.article}</Text>

          <Text style={styles.modalPrice}>{product.price} ₽</Text>

          <Text style={styles.modalDescription}>
            <Text style={styles.DescriptionProduct}>Описание: </Text>
            {product.description} </Text>    
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)', 
  },
  modalView: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 2,
    shadowRadius: 4,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
    padding: 5,
  },
  modalImage: {
    width: '100%',
    height: 200,
    marginBottom: 15,
    marginTop: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalArticle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  modalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2ecc71',
    marginBottom: 15,
  },
  modalDescription: {
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 15,
    width: '100%',
  },
  DescriptionProduct: {
     fontSize: 16,
     fontWeight: "bold", 
  },
});

export default ProductModal;