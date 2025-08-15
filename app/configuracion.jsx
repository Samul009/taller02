import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, List, Switch, Button } from 'react-native-paper'; 
import { useRouter } from 'expo-router';
import usuarios from "./usuario.json";

export default function Configuracion() {
  const router = useRouter();
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);
  const [isDarkModeEnabled, setIsDarkModeEnabled] = useState(false);
  const [showAccountDetails, setShowAccountDetails] = useState(false);
  
  
  const loggedInUser = usuarios[2];

  const toggleNotifications = () => setIsNotificationsEnabled(!isNotificationsEnabled);
  const toggleDarkMode = () => setIsDarkModeEnabled(!isDarkModeEnabled);
  
  const theme = {
    backgroundColor: isDarkModeEnabled ? '#121212' : '#f2f2f7',
    textColor: isDarkModeEnabled ? '#ffffff' : '#000000',
    cardColor: isDarkModeEnabled ? '#1e1e1e' : 'white',
  };


  const handleGoBack = () => {
    setShowAccountDetails(false);
  };

  
  if (showAccountDetails) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.backgroundColor, padding: 20 }}>
        <Button
          onPress={handleGoBack}
          style={{ alignSelf: 'flex-start', marginTop: 10, marginBottom: 10 }}
          labelStyle={{ color: '#007AFF' }}
        >
          <Text style={{ color: '#4d97e7ff' }}>Volver</Text>
        </Button>

        <Text variant="headlineLarge" style={{ fontWeight: 'bold', marginBottom: 20, color: theme.textColor, textAlign: 'center' }}>Mi Cuenta</Text>


        <List.Section style={{ backgroundColor: theme.cardColor, borderRadius: 10, overflow: 'hidden' }}>
          <List.Item
            title="Nombre"
            titleStyle={{ color: theme.textColor, fontWeight: 'bold' }}
            description={loggedInUser.nombre}
            descriptionStyle={{ color: theme.textColor }}
            style={{ borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}
          />
          <List.Item
            title="Correo electrónico"
            titleStyle={{ color: theme.textColor, fontWeight: 'bold' }}
            description={loggedInUser.email}
            descriptionStyle={{ color: theme.textColor }}
          />
        </List.Section>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.backgroundColor }}> 
      <View style={{ padding: 20, paddingTop: 60 }}>
        <Text variant="headlineLarge" style={{ fontWeight: 'bold', marginBottom: 20, color: theme.textColor }}>Configuración</Text>

        <List.Section style={{ backgroundColor: theme.cardColor, borderRadius: 10, overflow: 'hidden' }}>
          
          <List.Item
            title="Cuenta"
            titleStyle={{ color: theme.textColor }}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => setShowAccountDetails(true)}
            style={{ borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}
          />

          <List.Item
            title="Notificaciones"
            titleStyle={{ color: theme.textColor }}
            right={() => (
              <Switch
                value={isNotificationsEnabled}
                onValueChange={toggleNotifications}
                color="#007AFF" 
              />
            )}
            onPress={toggleNotifications} 
            style={{ borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}
          />

          <List.Item
            title="Modo Oscuro"
            titleStyle={{ color: theme.textColor }}
            right={() => (
              <Switch
                value={isDarkModeEnabled}
                onValueChange={toggleDarkMode}
                color="#007AFF"
              />
            )}
            onPress={toggleDarkMode}
            style={{ borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}
          />
          
          <List.Item
            title="Privacidad"
            titleStyle={{ color: theme.textColor }}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => console.log('Navegar a Privacidad')}
            style={{ borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}
          />
          <List.Item
            title="Seguridad"
            titleStyle={{ color: theme.textColor }}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => console.log('Navegar a Seguridad')}
            style={{ borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}
          />
          <List.Item
            title="Ayuda"
            titleStyle={{ color: theme.textColor }}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => console.log('Navegar a Ayuda')}
          />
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