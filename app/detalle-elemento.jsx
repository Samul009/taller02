import React from 'react';
import { ScrollView, View, Image } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function DetalleElemento() {
  const router = useRouter();
  
  const params = useLocalSearchParams();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ padding: 20 }}>
        
        <Image
          source={{ uri: params.urlImagen }}
          style={{
            borderRadius: 20,
            width: 180,
            height: 180,
            justifyContent: 'center',
            alignSelf: 'center',
            marginTop: 20,
            marginBottom: 30,
          }}
        />

       
        <Text variant="displaySmall" style={{ fontWeight: 'bold', textAlign: 'center', marginBottom: 5 }}>
          {params.titulo}
        </Text>

       
        <Text variant="bodyLarge" style={{ color: '#6e6e6e', textAlign: 'center', marginBottom: 40 }}>
          {params.descripcion}
        </Text>

       
        <Button
          mode="contained"
          onPress={() => console.log('Acción pressed')}
          style={{
            backgroundColor: '#4267B2',
            borderRadius: 10,
            paddingVertical: 8,
            width: '80%',
            alignSelf: 'center',
          }}
          labelStyle={{ fontSize: 18 }}
        >
          Acción
        </Button>
      </View>
    </ScrollView>
  );
}