import { ScrollView, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';

const VIEWS = Array.from({ length: 1000 }, (_, i) => i);

export default function TabOneScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>1000 Views</Text>
      {VIEWS.map((i) => (
        <View key={i} style={styles.box} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  box: {
    width: '90%',
    height: 20,
    marginBottom: 4,
    backgroundColor: '#4a90e2',
    borderRadius: 4,
  },
});
