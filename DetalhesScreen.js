
import React, { useState } from "react";

import { View, Text, StyleSheet, TouchableOpacity, Image, Modal,Alert, } from "react-native";

export default function DetalhesScreen({ navigation, route }) {
  const [modalVisible, setModalVisible] = useState(false);
  const { carrinho } = route.params;
  const carrinhoNormalizado = carrinho.map(item => ({
  ...item,
  preco: Number(item.preco) || 0,
}));

  const frete = 9.90;

  const totalProdutos = carrinhoNormalizado.reduce(
    (total, item) => total + item.preco,
    0
  );
  function removerItem(index) {
  const novoCarrinho = [...carrinho];
  novoCarrinho.splice(index, 1);

  navigation.setParams({
    carrinho: novoCarrinho,
  });
}

  const total = totalProdutos + frete;

  return (
  <View style={styles.container}>
    <Text style={styles.titulo}>Carrinho</Text>

    {carrinhoNormalizado.map((item, index) => (
      <View key={index} style={styles.item}>

        <TouchableOpacity
          style={styles.botaoRemover}
          onPress={() => removerItem(index)}
        >
          <Text style={styles.textoRemover}>✕</Text>
        </TouchableOpacity>

        <Image
          source={{ uri: item.imagem }}
          style={styles.imagem}
        />

        <View style={styles.infoProduto}>
          <Text style={styles.nome}>{item.nome}</Text>
        </View>

      <Text style={styles.preco}>
        R$ {item.preco.toFixed(2)}
      </Text>

      </View>
    ))}

    <View style={styles.resumo}>
      <View style={styles.linhaResumo}>
        <Text>Produtos</Text>
        <Text>R$ {totalProdutos.toFixed(2)}</Text>
      </View>

      <View style={styles.linhaResumo}>
        <Text>Frete</Text>
        <Text>R$ {frete.toFixed(2)}</Text>
      </View>

      <View style={styles.linhaResumo}>
        <Text style={styles.totalTexto}>Total</Text>
        <Text style={styles.total}>
          R$ {total.toFixed(2)}
        </Text>
      </View>
    </View>
    <TouchableOpacity
      style={styles.botaoComprar}
      onPress={() => setModalVisible(true)}
    >
      <Text style={styles.botaoComprarTexto}>
        Finalizar Compra
      </Text>
    </TouchableOpacity>
    <TouchableOpacity
      style={styles.botao}
      onPress={() => navigation.navigate("Home")}
    >
      <Text style={styles.botaoTexto}>Voltar para Home</Text>
    </TouchableOpacity>
    <Modal
  visible={modalVisible}
  transparent
  animationType="fade"
>
  <View style={styles.modalFundo}>
    <View style={styles.modal}>

      <Text style={styles.modalTitulo}>
        Escolha a forma de pagamento
      </Text>

      <TouchableOpacity
        style={styles.opcao}
        onPress={() => {
          setModalVisible(false);
          Alert.alert(
            "Compra realizada!",
            "Pagamento via PIX selecionado."
          );
        }}
      >
        <Text style={styles.opcaoTexto}>PIX</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.opcao}
        onPress={() => {
          setModalVisible(false);
          Alert.alert(
            "Compra realizada!",
            "Pagamento via Boleto selecionado."
          );
        }}
      >
        <Text style={styles.opcaoTexto}>Boleto</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setModalVisible(false)}
      >
        <Text style={{ color: "red", marginTop: 15 }}>
          Cancelar
        </Text>
      </TouchableOpacity>

    </View>
  </View>
</Modal>
  </View>
);}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#427a22",
  },

  titulo: {
    fontSize: 30,
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },

  item: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  infoProduto: {
  flex: 1,
  marginRight: 10,
  },

  nome: {
  fontSize: 16,
  fontWeight: "bold",
},

preco: {
  fontSize: 16,
  fontWeight: "bold",
  color: "#2e7d32",
},

resumo: {
  backgroundColor: "#fff",
  borderRadius: 10,
  padding: 15,
  marginTop: 20,
},

linhaResumo: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 10,
},

totalTexto: {
  fontSize: 18,
  fontWeight: "bold",
},

total: {
  fontSize: 18,
  fontWeight: "bold",
  color: "#2e7d32",
},

  botao: {
    width: "40%",
    alignSelf: "center",
    marginTop: 20,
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
  imagem: {
  width: 70,
  height: 70,
  borderRadius: 8,
  marginRight: 15,
},
botaoRemover: {
  position: "absolute",
  top: 8,
  right: 8,
  width: 24,
  height: 24,
  borderRadius: 12,
  backgroundColor: "#d32f2f",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1,
},

textoRemover: {
  color: "#fff",
  fontSize: 14,
  fontWeight: "bold",
},
botaoComprar: {
  backgroundColor: "#1B5E20",
  padding: 15,
  borderRadius: 8,
  alignItems: "center",
  marginTop: 20,
},

botaoComprarTexto: {
  color: "#fff",
  fontSize: 18,
  fontWeight: "bold",
},

modalFundo: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "rgba(0,0,0,0.5)",
},

modal: {
  width: 300,
  backgroundColor: "#fff",
  borderRadius: 10,
  padding: 20,
  alignItems: "center",
},

modalTitulo: {
  fontSize: 20,
  fontWeight: "bold",
  marginBottom: 20,
},

opcao: {
  width: "100%",
  padding: 15,
  backgroundColor: "#427a22",
  borderRadius: 8,
  marginBottom: 10,
},

opcaoTexto: {
  color: "#fff",
  textAlign: "center",
  fontWeight: "bold",
  fontSize: 18,
},
});