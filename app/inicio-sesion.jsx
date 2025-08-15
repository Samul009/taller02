import React, { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';
import usuarios from "./usuario.json";

export default function InicioSesion() {
  // Define los estados para guardar el correo y la contraseña ingresados por el usuario.
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  // Usa el hook useRouter de Expo para manejar la navegación.
  const router = useRouter();

  // Esta función se encarga de la lógica de inicio de sesión.
  const handleLogin = () => {
    // 1. Busca un usuario en el array 'usuarios' cuyo correo coincida con el correo ingresado.
    // La comparación se hace en minúsculas para que no distinga entre mayúsculas y minúsculas.
    const usuarioEncontrado = usuarios.find(
      (u) => u.email.toLowerCase() === correo.toLowerCase()
    );

    if (usuarioEncontrado) {
      // 2. Si se encuentra el usuario, verifica si la contraseña es correcta.
      if (usuarioEncontrado.password === contrasena) {
        // 3. La contraseña es correcta: muestra un mensaje de éxito.
        Alert.alert(
          'Acceso Correcto',
          `¡Bienvenido, ${usuarioEncontrado.nombre}!`
        );
        // Aquí puedes agregar la lógica para navegar a otra pantalla, como la principal.
        // router.push('pantalla-principal');
      } else {
        // 4. La contraseña es incorrecta: muestra un mensaje de error.
        Alert.alert('Error', 'Datos de acceso incorrectos.');
      }
    } else {
      // 5. El usuario no existe en la base de datos (archivo JSON).
      Alert.alert('Error', 'El usuario no existe.');
    }
  };

  return (
    <ScrollView>
      <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
        {/* Título de la pantalla */}
        <Text variant="headlineLarge" style={{ paddingHorizontal: 60, paddingTop: 120, fontWeight: 'bold', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          INICIAR SESION
        </Text>
        {/* Campo de texto para el correo electrónico */}
        <TextInput
          label="Correo electrónico"
          mode="outlined"
          value={correo}
          onChangeText={setCorreo}
          style={{ marginBottom: 10 }}
        />
        {/* Campo de texto para la contraseña (oculta los caracteres) */}
        <TextInput
          label="Contraseña"
          mode="outlined"
          secureTextEntry
          value={contrasena}
          onChangeText={setContrasena}
          style={{ marginBottom: 10 }}
        />
        {/* Botón para recuperar contraseña */}
        <Button
          onPress={() => router.push("formulario-registro")}
          style={{ padding: 2, color: 'red' }}
        >
          ¿Olvidaste tu contraseña?
        </Button>
        {/* Botón principal para iniciar sesión. Llama a la función 'handleLogin' al presionarlo. */}
        <Button
          mode="contained"
          onPress={handleLogin}
          style={{ marginTop: 10, paddingLeft: 10, paddingRight: 10, padding: 5, backgroundColor: '#1e01faff' }}
        >
          Iniciar sesión
        </Button>
        {/* Texto separador */}
        <Text style={{ textAlign: 'center', marginTop: 10 }}>_____________________   o   ___________________</Text>
        {/* Botones para inicio de sesión con Google y Apple */}
        <Button
          icon="google"
          mode="contained"
          onPress={() => console.log('Google login pressed')}
          style={{ marginTop: 10, padding: 5, backgroundColor: '#50b379ff' }}
        >
          Iniciar sesión con Google
        </Button>
        <Button
          icon="apple"
          mode="contained"
          onPress={() => console.log('Apple login pressed')}
          style={{ marginTop: 10, padding: 5, backgroundColor: '#303536ff' }}
        >
          Iniciar sesión con Apple
        </Button>
      </View>
    </ScrollView>
  );
}









