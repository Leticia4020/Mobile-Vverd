import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation, route }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tela Inicial</Text>


      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Lista")}
      >
        <Text style={styles.botaoTexto}>Ver Todos os Produtos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() =>
          navigation.navigate("Perfil", {
            email: route.params?.email,
            senha: route.params?.senha,
          })
        }
      >
        <Text style={styles.botaoTexto}>Meu Perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 10,
    justifyContent: "center",
    backgroundColor: "#427a22",
  },
  titulo: {
    fontSize: 57,
    marginBottom: 20,
    textAlign: "center",
    color: "#ffffff",
  },
  titulo1: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  botao: {
    width: "40%",
    alignSelf: "center",
    marginTop: 10,
    backgroundColor: "#ffffff",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
  },
  botaoTexto: {
    color: "#427a22",
    fontSize: 16,
    fontWeight: "bold",
  },
});