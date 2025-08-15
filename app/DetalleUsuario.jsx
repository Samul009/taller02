import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text, Button, Avatar, List } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function DetalleUsuario() {
  const router = useRouter();
  const { urlImagen, nombre, email } = useLocalSearchParams();

  const opciones = [
    { titulo: 'Editar perfil', icon: 'file-document-edit-outline' },
    { titulo: 'Notificaciones', icon: 'bell-outline' },
    { titulo: 'Configuración', icon: 'cog-outline' },
    { titulo: 'Ayuda', icon: 'help-circle-outline' },
  ];

  const borde = { borderBottomWidth: 1, borderBottomColor: '#f0f0f0' };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f2f2f7' }}>
      <View style={{ padding: 20, paddingTop: 60 }}>
        <Button
          onPress={router.back}
          style={{ alignSelf: 'flex-start', marginBottom: 20 }}
          labelStyle={{ color: '#007AFF' }}
        >
          Volver
        </Button>

        <View style={{ alignItems: 'center', marginVertical: 20 }}>
          <Avatar.Image size={120} source={{ uri: urlImagen }} style={{ backgroundColor: '#e0e0e0', marginBottom: 10 }} />
          <Text variant="headlineMedium" style={{ fontWeight: 'bold', marginBottom: 5 }}>{nombre}</Text>
          <Text variant="bodyMedium" style={{ color: '#6e6e6e' }}>{email}</Text>
        </View>

        <List.Section style={{ backgroundColor: 'white', borderRadius: 10, overflow: 'hidden' }}>
          {opciones.map((op, i) => (
            <List.Item
              key={op.titulo}
              title={op.titulo}
              left={props => <List.Icon {...props} icon={op.icon} />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => console.log(`Navegar a ${op.titulo}`)}
              style={i < opciones.length - 1 ? borde : null}
            />
          ))}
        </List.Section>

        <Button
          mode="text"
          onPress={() => console.log('Cerrar sesión')}
          labelStyle={{ color: '#007AFF', fontSize: 18, fontWeight: 'bold' }}
          style={{ marginTop: 30, alignSelf: 'center' }}
        >
          Cerrar sesión
        </Button>
      </View>
    </ScrollView>
  );
}
