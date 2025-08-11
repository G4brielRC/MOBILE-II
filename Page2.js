import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';


const Page2 = () => {
  return (
    <View>
    <Text style = {styles.text}> boa noite! </Text>
    </View>
  )
 
}
const styles = StyleSheet.create( {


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
export default Page2