import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text, List } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 

{/* Lista de servicios */}
const servicios = [
  {
    id: '1',
    title: 'Servicio de Notificación Telefónica',
    description: 'Abrir servicios telefónicos para alertas de dispositivos para mejor la notificación en tiempo real.',
    icon: 'phone-outline',
    iconColor: '#8BC34A',
  },
  {
    id: '2',
    title: 'Protección inteligente',
    description: 'Aplicación de alarma para el hogar, protegiendo la seguridad de tu hogar.',
    icon: 'shield-outline',
    iconColor: '#64B5F6',
  },
  {
    id: '3',
    title: 'Compras',
    description: 'Encuentra rápidamente productos y marcas, descubre más productos inteligentes.',
    icon: 'cart-outline',
    iconColor: '#FFB300',
  },
  {
    id: '4',
    title: 'Maestro de Iluminación',
    description: 'Proporcione soluciones de iluminación personalizadas a basadas en IA.',
    icon: 'lightbulb-outline',
    iconColor: '#9C27B0',
  },
  {
    id: '5',
    title: 'Asistente de voz de terceros',
    description: 'Utiliza altavoces inteligentes.',
    icon: 'home-account',
    iconColor: '#42A5F5',
  },
];

export default function ListaServicios() {
   const router = useRouter();

   return (
     <ScrollView style={{ flex: 1, backgroundColor: '#f2f2f7' }}>
       <View style={{ padding: 20, paddingTop: 60 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
          <MaterialCommunityIcons name="home-outline" size={28} color="black" />
          <MaterialCommunityIcons name="cog-outline" size={28} color="black" />
        </View>

      
        <Text variant="headlineLarge" style={{ fontWeight: 'bold', marginBottom: 20 }}>Lista de servicios</Text>

        {/* Lista dinamica */}
        <List.Section style={{ backgroundColor: 'white', borderRadius: 10, overflow: 'hidden' }}>
         {servicios.map(servicio => (
            <List.Item
              key={servicio.id}
              title={servicio.title}
              description={servicio.description}
              left={props => <List.Icon {...props} icon={servicio.icon} color={servicio.iconColor} />} 
              right={props => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => console.log(`Navegar a ${servicio.title}`)}
              style={{ borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}
            />
          ))}
        </List.Section>
      </View>
    </ScrollView>
 );
}