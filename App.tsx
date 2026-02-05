//Importar o React e os hooks useEffect e useState
import React, {useEffect, useState} from "react";

// importar componentes básicos do React Native 
import { Image, StyleSheet, Text, View } from "react-native";

function App(): React.JSX.Element{

// Estado que armazena o nome da cidade
const [city, setCity] = useState<string>("Presidente Epitácio");
 
// estado que armazena a umidade 
const[humity, setHumidity] = useState<string>("15");

// estado que armazena a condição do clima
const[condition, setcondition] = useState<string>("Ensolarado");

// estado que armazena a probabillidade de chuva
const [rainprobability, setRainProbability] = useState<string>("30")

// estado que armazena a sensação termica
const [feelsLike, setFellsLike] = useState<string>("41")

// estado que armazena a temperatura atual
const [temperatura, setTemperatura] = useState<string>("37")
// estado booleano que controla se é dia ou noite
const [night, setNight] = useState<boolean>(false);

function isNight(){
  // obtém a hora atual (0 a 23)
  const hour = new Date().getHours();
  console.log(hour);

  //se for após 18hrs ou antes das 6h, considera noite
  if (hour >=18 || hour < 6){
    setNight(true);

  }
else {
  setNight(false);
  }
}

//Hook que vai ser executado a cada minuto
useEffect(() => {

// Executa a verificação assim que o app abre
isNight();

// cria um intervalo que verifica a cada 1 minuto
const intervalId = setInterval(()=> {
  isNight();
}, 60000);

// função da limpeza: remove o intervalo ao desmontar o componente
return() => {
  clearInterval(intervalId);
  };

}, []);


// Rendarização do componente
return (
  // Container principal com fundo dinâmico (dia ou noite)
  <View
    style={[
      styles.container,
      styles.containerBgDay
    ]}
    >
    {/* cabeçalho com o nome da cidade */}
    <View style={styles.header}>
      <Text style={styles.city}>{city}</Text>
    </View>

    {/* Container com temperatura e ícone   */}
  <View style={styles.detailsContainer}>
    <Text style={styles.temperatura}>{temperatura}</Text>
    <Image
      source={require('./assets/images/icon3.png')}
      style={styles.weatherIcon}
    />
    </View>
{/* Informações adicionais do clima */}
<View>
    <Text style={styles.weatherCondition}>{condition}</Text>
    <Text style={styles.text}>Sensação Térmica: {feelsLike} ºC</Text>
    <Text style={styles.text}>Probabilidade de chuva: {rainprobability}%</Text>
    <Text style={styles.text}>Umidade: {humity}%</Text>
    </View>

  {/* Imagem decorativa no rodapé */}
  <Image
     source={require('./assets/images/cidade.png')}
     style={styles.bottomImage}
  />

  </View>


);
}

// Estilos da aplicativo 
const styles = StyleSheet.create({

  // Container principal
  container: {
    flex: 1,
    padding: 20
  },
  // cor de fundo durante o dia
  containerBgDay:{
    backgroundColor: '#09d3f3'
  },
  // cor de fundo durante a noite
    containerBgNight:{
      backgroundColor: '#333'
    },

  bottomImage:{
    width:'115%',
    position:'absolute',
    bottom: 0,
    resizeMode:'cover',
    height:'57%'
  },
   // cabeçalho 
   header: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20
   },

   //Texto do nome da cidade
   city:{
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 25
   },

   // Ícone do clima
   weatherIcon: {
    width:100,
    height:100,
    alignSelf: 'flex-end',
    marginBottom:20,
    flexDirection: 'row'
   },

   //container da temperatura e ícone
   detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
    
   },

   weatherCondition: {
    fontSize: 18,
    fontWeight: 'bold',
    alignSelf: 'flex-end',
    marginBottom: 20,
    color: '#fff'
   },

   //Texto da temperatura
   temperatura: {
    fontSize: 55,
    marginBottom: 20,
    color: '#fff'
   },

   // Texto padrão das informações
   text: {
    fontSize: 17,
    color: '#fff',
    marginBottom: 10,
    fontStyle: 'italic'
   },





});


// exporta o componente para uso no app
export default App;



























