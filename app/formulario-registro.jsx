import React, { useState } from 'react';
import { ScrollView, View, Alert } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';

import usuarios from "./usuario.json";

export default function FormularioRegistro() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");


   const handleRegistro = () => {

    const usuarioExistente = usuarios.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (usuarioExistente) {
      Alert.alert(
        "Error en el registro",
        "El correo electrónico ya está registrado."
      );
    } else {

      Alert.alert(
        "Registro exitoso",
        "El usuario fue creado con éxito."
      );
      console.log('Nuevo usuario:', { nombre, email, password });
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: 'white' }}>
     <View style={{ padding: 20 }}>
    
       <Text variant="headlineLarge" style={{ fontWeight: 'bold', textAlign: 'center', marginBottom: 30, marginTop: 40 }}>Registro</Text>

        {/* Campo de Nombre */}
        <TextInput
          style={{ marginHorizontal: 0, marginBottom: 15, backgroundColor: 'white' }}
          mode="outlined"
          label="Nombre"
          value={nombre}
          onChangeText={setNombre}
        />

        {/* Campo de Correo electrónico */}
        <TextInput
          style={{ marginHorizontal: 0, marginBottom: 15, backgroundColor: 'white' }}
          mode="outlined"
          label="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

       {/* Campo de Contraseña */}
        <TextInput
          style={{ marginHorizontal: 0, marginBottom: 15, backgroundColor: 'white' }}
          mode="outlined"
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
       />

        {/* Campo de Confirmar contraseña */}
        <TextInput
         style={{ marginHorizontal: 0, marginBottom: 30, backgroundColor: 'white' }}
          mode="outlined"
          label="Confirmar contraseña"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <Button
          mode="contained"
          onPress={handleRegistro}
          style={{
            backgroundColor: '#4267B2', 
            borderRadius: 10, 
            paddingVertical: 8, 
            width: '100%', 
            alignSelf: 'center', 
          }}
          labelStyle={{ fontSize: 18 }}
          >
          Registrarse
        </Button>
      </View>
    </ScrollView>
  );
}