import React, { useState } from "react";
import { View, Text, TextInput, Button, TouchableOpacity, StyleSheet } from "react-native";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function entrar() {
    if (email === "" || senha === "") {
      alert("Preencha email e senha");
      return;
    }
    if (!email.includes("@")) {
      alert("email inválido");
      return;
    }
    if(senha.length < 8) {
      alert("Deve conter 8 caracteres")
      return;
    }

    navigation.navigate("Home", {
    email,
    senha,
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo1}>Vverd</Text>
        <Text style={styles.titulo}>Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite seu email"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />
          <TouchableOpacity onPress={entrar} style={styles.btn}>
            <Text style={styles.btnText}>Entrar</Text>
          </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#427a22",
  },
  titulo: {
    fontSize: 37,
    marginBottom: 20,
    textAlign: "center",
    color: "#ffffff",
  },
  titulo1: {
    fontSize: 57,
    marginBottom: 20,
    textAlign: "center",
    color: "#2b5313",
  },
  input: {
  width: "60%",
  borderWidth: 1,
  borderColor: "#999",
  paddingVertical: 10,
  paddingHorizontal: 12,
  marginBottom: 12,
  borderRadius: 8,
  backgroundColor: "#fff",
  alignSelf: "center",
  },
  btn: {
    width: "40%",
    alignSelf: "center",
    marginTop: 10,
    backgroundColor: "#ffffff",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
  },
  btnText: {
    color: "#427a22",
    fontSize: 16,
    fontWeight: "bold",
  },
  card: {
  width: "40%",
  backgroundColor: "#ffffff8f",
  padding: 25,
  borderRadius: 15,
  alignSelf: "center",
  elevation: 5,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 5,
},
});