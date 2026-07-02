import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function ListaScreen({ navigation }) {
  const [carrinho, setCarrinho] = useState([]);

  function adicionarAoCarrinho(produto) {
    setCarrinho([...carrinho, produto]);
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.titulo}>Lista de Itens</Text>



    <View style={styles.lista}>
      <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/1f07a4297cc3998a4263c65f9910818a.jpg?v=1757616847&width=823",
          }}
          style={styles.logo}
          
        />
        <Text style={styles.texto}>CHÁ DIA & NOITE</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
        <TouchableOpacity
          style={styles.botaoCard}
          onPress={() =>
            adicionarAoCarrinho({
              nome: "CHÁ DIA & NOITE",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/1f07a4297cc3998a4263c65f9910818a.jpg?v=1757616847&width=823"
            })
          }
>
  <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
</TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/57793abfe3fc14bc74b4a81f988b3b1d.jpg?v=1755272541&width=823",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>CHA MISTO CAMOMILA E MARACUJA VVERD</Text>
         <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "CHA MISTO CAMOMILA E MARACUJA VVERD",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/57793abfe3fc14bc74b4a81f988b3b1d.jpg?v=1755272541&width=823"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/569c0e22bfdce4bca6c958eaa328b165.jpg?v=1755272551&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>CHÁ MISTO LARANJA E LIMÃO COM GENGIBRE VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "CHÁ MISTO LARANJA E LIMÃO COM GENGIBRE VVERD",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/569c0e22bfdce4bca6c958eaa328b165.jpg?v=1755272551&width=1100"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/53546c80e7e0c989f7e3f7c12cb31422.jpg?v=1755272531",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>CHA MISTO CAMOMILA E LIMÃO VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "CHA MISTO CAMOMILA E LIMÃO VVERD",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/53546c80e7e0c989f7e3f7c12cb31422.jpg?v=1755272531"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/390203cf4dd01a820eaf427b3e1759d5.jpg?v=1755272510&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>CHA DE HORTELA 10g VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "CHA DE HORTELA 10g VVERD",
              preco: 29.90, 
              imagem: "https://vverd.com.br/cdn/shop/files/390203cf4dd01a820eaf427b3e1759d5.jpg?v=1755272510&width=1100"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

            <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/MULHER_MOCKUP.png?v=1769531347&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>ROLL-ON MULHER 10ML VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "ROLL-ON MULHER 10ML VVERD",
              preco: 29.90, 
              imagem: "https://vverd.com.br/cdn/shop/files/MULHER_MOCKUP.png?v=1769531347&width=1100"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

            <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/ALIVIO_DO_STRESS_MOCKUP.png?v=1769531475&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>ROLL-ON ALÍVIO DO STRESS 10ML VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "ROLL-ON ALÍVIO DO STRESS 10ML VVERD",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/ALIVIO_DO_STRESS_MOCKUP.png?v=1769531475&width=1100"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

            <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/SACIEDADE_FIT_MOCKUP.png?v=1769531441&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>ROLL-ON SACIEDADE FIT 10ML VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "ROLL-ON SACIEDADE FIT 10ML VVERD",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/SACIEDADE_FIT_MOCKUP.png?v=1769531441&width=1100"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

            <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/ENERGIA_FIT_MOCKUP.png?v=1769531456&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>ROLL-ON ENERGIA FIT 10ML VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "ROLL-ON ENERGIA FIT 10ML VVERD",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/ENERGIA_FIT_MOCKUP.png?v=1769531456&width=1100"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

            <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/IMUNIDADE_MOCKUP.png?v=1769531398&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>ROLL-ON IMUNIDADE 10ML VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "ROLL-ON IMUNIDADE 10ML VVERD",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/IMUNIDADE_MOCKUP.png?v=1769531398&width=1100"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

            <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/FOCUS_MOCKUP.png?v=1769531378&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>ROLL-ON FOCUS 10ML VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "ROLL-ON FOCUS 10ML VVERD",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/FOCUS_MOCKUP.png?v=1769531378&width=1100"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>

            <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/CAPAS.png?v=1768564634&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>ÓLEO VEGETAL SEMENTE DE UVA 50ML VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "ÓLEO VEGETAL SEMENTE DE UVA 50ML VVERD",
              preco: 29.90,
              imagem: "https://vverd.com.br/cdn/shop/files/CAPAS.png?v=1768564634&width=1100"
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>


      <View style={styles.card}>
        <Image
          source={{
            uri: "https://vverd.com.br/cdn/shop/files/ARTE_DO_YONI_JOICE.jpg?v=1760643199&width=1100",
          }}
          style={styles.logo}
        />
        <Text style={styles.texto}>ÓLEO ÍNTIMO NATURAL YONI VVERD</Text>
        <Text style={styles.preco}>R$ 29,90</Text>
          <TouchableOpacity style={styles.botaoCard} onPress={() =>
            adicionarAoCarrinho({
              nome: "ÓLEO ÍNTIMO NATURAL YONI VVERD",
              preco: 29.90, 
              imagem: "https://vverd.com.br/cdn/shop/files/ARTE_DO_YONI_JOICE.jpg?v=1760643199&width=1100",
            })
          }>    
           <Text style={styles.botaoCardTexto}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
      </View>
      </View>
      <TouchableOpacity
        style={styles.botao}
       onPress={() =>navigation.navigate("Detalhes", {carrinho,})}
       >
        <Text style={styles.botaoTexto}>Carrinho</Text>

        {carrinho.length > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeTexto}>{carrinho.length}</Text>
          </View>
        )}
      </TouchableOpacity>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
   
    padding: 20,
    backgroundColor: "#427a22",
    alignItems: "center",
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    color: "#fff",
  },
  item: {
    fontSize: 18,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  logo: {
    width: 145,
    height: 145,
    resizeMode: "contain",
  },
  lista: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    width: "100%",
    gap:15,
  },
    card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    width: 200,
    elevation: 5,
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
    texto: {
    marginTop: 10,
    fontSize: 14,
    textAlign: "center",
    fontWeight: "bold",
  },

    botao: {
      width: "40%",
      alignSelf: "center",
      marginTop: 10,
      backgroundColor: "#ffffff",
      paddingVertical: 14,
      borderRadius: 6,
      alignItems: "center",
      position: "relative",
    },
    botaoTexto: {
    color: "#427a22",
    fontSize: 16,
    fontWeight: "bold",
  },
  preco: {
  marginTop: 5,
  fontSize: 16,
  fontWeight: "bold",
  color: "#2e7d32",
},

botaoCard: {
  marginTop: 10,
  backgroundColor: "#427a22",
  paddingVertical: 8,
  paddingHorizontal: 10,
  borderRadius: 6,
  width: "100%",
  alignItems: "center",
},
botaoCardTexto: {
  color: "#fff",
  fontWeight: "bold",
  fontSize: 13,
},
badge: {
  position: "absolute",
  top: -8,
  right: -8,
  width: 24,
  height: 24,
  borderRadius: 12,
  backgroundColor: "red",
  justifyContent: "center",
  alignItems: "center",
},

badgeTexto: {
  color: "#fff",
  fontWeight: "bold",
  fontSize: 12,
},
});