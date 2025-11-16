import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function App() {
  const [poids, setPoids] = useState('');
  const [taille, setTaille] = useState('');
  const [imc, setImc] = useState(null);
  const [category, setCategory] = useState(null);

  const getCategory = (imcValue) => {
    if (imcValue < 18.5) {
      return {
        name: 'Maigreur',
        color: '#00BCD4',
        range: '<18.5',
        image: require('./assets/maigre.png'),
      };
    } else if (imcValue >= 18.5 && imcValue < 25) {
      return {
        name: 'Normal',
        color: '#8BC34A',
        range: '18.5 - 25',
        image: require('./assets/normal.png'),
      };
    } else if (imcValue >= 25 && imcValue < 30) {
      return {
        name: 'Surpoids',
        color: '#FFEB3B',
        range: '25 - 30',
        image: require('./assets/surpoids.png'),
      };
    } else if (imcValue >= 30 && imcValue < 40) {
      return {
        name: 'Obésité modérée',
        color: '#FF9800',
        range: '30 - 35',
        image: require('./assets/obese.png'),
      };
    } else {
      return {
        name: 'Obésité Sévère',
        color: '#F44336',
        range: '>40',
        image: require('./assets/t_obese.png'),
      };
    }
  };

  const calculateIMC = () => {
    if (poids && taille) {
      const poidsNum = parseFloat(poids);
      const tailleNum = parseFloat(taille) / 100;

      if (poidsNum > 0 && tailleNum > 0) {
        const imcValue = poidsNum / (tailleNum * tailleNum);
        setImc(imcValue.toFixed(2));
        setCategory(getCategory(imcValue));
      }
    }
  };

  const reset = () => {
    setPoids('');
    setTaille('');
    setImc(null);
    setCategory(null);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#7B1FA2" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>IMC For II-Master BDCC 1</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.subtitle}>Quel est votre IMC ?</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Poids</Text>
            <TextInput
              style={styles.input}
              value={poids}
              onChangeText={setPoids}
              placeholder="Entrez votre poids"
              keyboardType="numeric"
              placeholderTextColor="#aaa"
            />
            <Text style={styles.unit}>Kg</Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Taille</Text>
            <TextInput
              style={styles.input}
              value={taille}
              onChangeText={setTaille}
              placeholder="Entrez votre taille"
              keyboardType="numeric"
              placeholderTextColor="#aaa"
            />
            <Text style={styles.unit}>Cm</Text>
          </View>

          <TouchableOpacity style={styles.calculateButton} onPress={calculateIMC}>
            <Text style={styles.calculateButtonText}>Calculer IMC</Text>
          </TouchableOpacity>

          {imc && category && (
            <View style={styles.resultsContainer}>
              <Text style={styles.resultLabel}>Votre IMC est :</Text>
              <Text style={[styles.imcValue, { color: category.color }]}>{imc}</Text>

              <View style={styles.imageContainer}>
                <Image source={category.image} style={styles.bodyImage} resizeMode="contain" />
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  scrollContent: { flexGrow: 1 },

  header: {
    backgroundColor: '#7B1FA2',
    padding: 20,
    paddingTop: 55,
    alignItems: 'center',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  content: { padding: 20 },

  subtitle: {
    textAlign: 'center',
    color: '#9c27b0',
    marginBottom: 20,
    fontSize: 16,
    fontWeight: '600',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  label: { width: 70, fontWeight: 'bold', fontSize: 18 },

  input: {
    flex: 1,
    borderBottomWidth: 1.5,
    borderColor: '#999',
    paddingVertical: 8,
    fontSize: 18,
    marginHorizontal: 10,
    textAlign: 'center',
  },

  unit: { fontWeight: 'bold', fontSize: 18 },

  calculateButton: {
    backgroundColor: '#7B1FA2',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginVertical: 25,
    width: '70%',
    alignSelf: 'center',
  },

  calculateButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },

  resultsContainer: { marginTop: 10, alignItems: 'center' },

  resultLabel: { fontSize: 18, marginBottom: 10, fontWeight: 'bold' },

  imcValue: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },

  imageContainer: { marginTop: 10 },

  bodyImage: { width: 120, height: 160 },
});