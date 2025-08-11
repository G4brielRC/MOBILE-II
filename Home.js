import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';


const Home = () => {
  return (
    <ScrollView style={styles.container}>


      <View style={styles.box}>
        <Text style={styles.text}>
            CARTOON NETWORK</Text>


           <Text style = {styles.text}>
            Cartoon Network é um canal norte-americano de televisão por assinatura de rede de propriedade da Warner Bros.
            Discovery Networks, de propriedade da Warner Bros. Discovery, que vai ao ar principalmente com programação animada.
            O canal foi lançado em 1 de outubro de 1992, depois que Turner comprou o estúdio de animação com desenhos de Hanna-Barbera em 1991.
            Foi criado para transmitir por 24 horas para as propriedades de animação clássicos das bibliotecas Turner Broadcasting.
            O canal também transmite uma variedade de programas, que vão de animações com ação à comédia. 
            As séries originais começaram em 1992 com Space Ghost Costa a Costa, juntamente com desenhos animados como Cow and Chicken, Dexter's Laboratory, The Powerpuff Girls, Johnny Bravo, Ed, Edd n Eddy, Coragem, o Cão Covarde, Tom e Jerry, Looney Tunes, Pet Alien e Pecola. 
            Eles faziam parte de Desenhos Incríveis - O Show.
        </Text>


        <Image
          source={require('./assets/download.png')}
          style={styles.img_sede}
          resizeMode="over"
        />
      </View>
    </ScrollView>
  );
};




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },


  box: {
    backgroundColor: '#ffffff',
    padding: 19,
    marginHorizontal: 20,
    marginTop: 0,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },


  img_sede: {
    width: 380,
    height: 230,
    marginTop: 10,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#333436',
    alignSelf: 'center'
  },



  text: {
    fontSize: 16,
    fontFamily: 'Tahoma',
    margin: 8,
    color: '#000',
    textAlign: 'justify',
    lineHeight: 25,
    flexShrink: 1,
  },


});


export default Home;
