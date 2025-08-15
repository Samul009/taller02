import React, { useState, useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, TextInput, List, Avatar } from 'react-native-paper'; 
import { useRouter } from 'expo-router';
import usuarios from "./usuario.json";

export default function ListaUsuarios() {
  const router = useRouter();
  const [textoBuscar, setTextoBuscar] = useState('');
  const [listaFiltrada, setListaFiltrada] = useState(usuarios); 

  useEffect(() => {
    if (textoBuscar === '') {
      setListaFiltrada(usuarios);
    } else {
      const nuevaLista = usuarios.filter(item =>
        item.nombre.toLowerCase().includes(textoBuscar.toLowerCase())
      );
      setListaFiltrada(nuevaLista);
    }
  }, [textoBuscar]);


  const handlePressUsuario = (usuario) => {
    router.push({ pathname: 'DetalleUsuario', params: usuario });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f2f2f7' }}>
      <View style={{ padding: 20, paddingTop: 60 }}>
        <Text variant="headlineLarge" style={{ fontWeight: 'bold', marginBottom: 20 }}>Usuarios</Text>
        
    
        <TextInput
          style={{ marginBottom: 20, backgroundColor: 'white' }}
          mode="outlined"
          label="Buscar usuario"
          placeholder="Buscar por nombre..."
          value={textoBuscar}
          onChangeText={setTextoBuscar}
          left={<TextInput.Icon icon="magnify" />}
        />

      
        <List.Section style={{ backgroundColor: 'white', borderRadius: 10, overflow: 'hidden' }}>
          {listaFiltrada.map(usuario => (
            <List.Item
              key={usuario.id}
              title={usuario.nombre}
              description={usuario.email}
              left={props => (
                <Avatar.Image
                  size={40}
                  source={{ uri: usuario.urlImagen }}
                  style={{ backgroundColor: '#e0e0e0' }}
                />
              )}
              onPress={() => handlePressUsuario(usuario)}
              style={{ borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}
            />
          ))}
        </List.Section>
      </View>
    </ScrollView>
  );
}
