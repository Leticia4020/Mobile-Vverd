import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function PerfilScreen({ navigation, route }) {
  const { email, senha } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Perfil do Usuário</Text>

      <Text style={styles.info}>Email: {email}</Text>
      <Text style={styles.info}>Senha: {senha}</Text>

      <TouchableOpacity
        style={styles.botaoSair}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.bts}>Sair</Text>
      </TouchableOpacity>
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
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
  },

  info: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
  },

  botaoSair: {
    width: "40%",
    alignSelf: "center",
    marginTop: 20,
    backgroundColor: "#ffffff",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
  },

  bts: {
    color: "#427a22",
    fontSize: 16,
    fontWeight: "bold",
  },
});