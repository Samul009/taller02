import React, { useState, useEffect } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { List, TextInput, Button, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import lista from './lista.json';

export default function ListaElementos() {
  const [textoBuscar, setTextoBuscar] = useState('');
  const [listaFiltrada, setListaFiltrada] = useState(lista);
  const router = useRouter();

  useEffect(() => {
    if (textoBuscar === '') {
      setListaFiltrada(lista);
    } else {
      const nuevaLista = lista.filter(item =>
        item.titulo.toLowerCase().includes(textoBuscar.toLowerCase())
      );
      setListaFiltrada(nuevaLista);
    }
  }, [textoBuscar]);

  const handlePressItem = (item) => {
    router.push({ pathname: 'detalle-elemento', params: item });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ padding: 20 }}>
        <TextInput
          style={{ marginBottom: 20, backgroundColor: '#f6f6f6' }}
          mode="outlined"
          label="Buscar"
          placeholder="Buscar elemento..."
          value={textoBuscar}
          onChangeText={setTextoBuscar}
          left={<TextInput.Icon icon="magnify" />}
        />

        <List.Section>
          {listaFiltrada.map(item => (
            <View key={item.id} style={styles.itemContainer}>
              {/* Ícono grande a la izquierda */}
              <List.Icon icon="image" color="#3b5998" size={56} style={styles.icon} />

              {/* Texto arriba y botón abajo a la derecha */}
              <View style={styles.content}>
                <View>
                  <Text style={styles.title}>{item.titulo}</Text>
                  <Text style={styles.description}>{item.descripcion}</Text>
                </View>

                <View style={styles.buttonRow}>
                  <Button
                    mode="contained"
                    onPress={() => handlePressItem(item)}
                    style={styles.button}
                    labelStyle={styles.buttonLabel}
                  >
                    Acción
                  </Button>
                </View>
              </View>
            </View>
          ))}
        </List.Section>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  icon: {
    marginRight: 30,
    width: 50,
    height: 100,
  },

  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  description: {
    color: '#555',
    fontSize: 14,
  },
  buttonRow: {
    marginTop: 8,
    alignItems: 'flex-end',
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 6,
    paddingHorizontal: 16,
    height: 36,
    justifyContent: 'center',
  },
  buttonLabel: {
    fontSize: 14,
    color: 'white',
    textTransform: 'none',
  },
});
