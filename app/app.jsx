import { ScrollView, View } from 'react-native';
import { Text, List } from 'react-native-paper';
import { useRouter } from 'expo-router';

const pantallas = [
  { id: '1', title: 'Inicio de sesión', icon: 'lock', color: '#a3215bff', push: 'inicio-sesion' },
  { id: '2', title: 'Pantalla principal', icon: 'home', color: '#5780e9ff', push: 'pantalla-principal' },
  { id: '3', title: 'Lista de elementos', icon: 'format-list-bulleted', color: '#c49528ff', push: 'lista-elementos' },
  { id: '4', title: 'Detalle de elemento', icon: 'information-outline', color: '#f20404ff', push: 'detalle-elemento' },
  { id: '5', title: 'Formulario de registro', icon: 'view-list', color: '#5737caff', push: 'formulario-registro' },
  { id: '6', title: 'Configuración', icon: 'cog', color: '#70696cff', push: 'configuracion' },
  { id: '7', title: 'Perfil de usuario', icon: 'account', color: '#1d01d6ff', push: 'perfil-usuario' },
  { id: '8', title: 'Lista de servicios', icon: 'format-list-bulleted', color: '#70696cff', push: 'lista-servicios' },
  { id: '9', title: 'Autor', icon: 'account-circle', color: '#2979FF', push: 'autor' },
];

export default function App() {
  const router = useRouter();
  const borderStyle = { borderBottomWidth: 1, borderBottomColor: '#f0f0f0' };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f2f2f7' }}>
      <View style={{ padding: 20, paddingTop: 60 }}>
        <Text variant="headlineLarge" style={{ fontWeight: 'bold', marginBottom: 20 }}>Pantallas</Text>
        <List.Section style={{ backgroundColor: 'white', borderRadius: 10, overflow: 'hidden' }}>
          {pantallas.map(({ id, title, icon, color, push }, i) => (
            <List.Item
              key={id}
              title={title}
              left={props => <List.Icon {...props} icon={icon} color={color} />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => router.push(push)}
              style={i < pantallas.length - 1 ? borderStyle : null}
            />
          ))}
        </List.Section>
      </View>
    </ScrollView>
  );
}
