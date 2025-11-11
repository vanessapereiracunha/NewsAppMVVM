import * as Linking from 'expo-linking';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import * as Animatable from 'react-native-animatable';
import Article from '../model/entities/Article';

export default function DetailsScreen() {
  const { article } = useLocalSearchParams();
  const parsedArticle: Article = JSON.parse(article as string);

  const openFullArticle = () => {
    Linking.openURL(parsedArticle.url);
  };

  return (
    <ScrollView style={styles.container}>
      {parsedArticle.urlToImage && (
        <Animatable.Image
          animation="fadeIn"
          duration={800}
          source={{ uri: parsedArticle.urlToImage }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      <Animatable.Text animation="fadeInDown" style={styles.title}>
        {parsedArticle.title}
      </Animatable.Text>

      <Text style={styles.source}>
        {parsedArticle.source.name} •{' '}
        {new Date(parsedArticle.publishedAt).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })}
      </Text>

      <Text style={styles.content}>
        {parsedArticle.description ||
          parsedArticle.content ||
          'Conteúdo não disponível.'}
      </Text>

      <TouchableOpacity style={styles.button} onPress={openFullArticle}>
        <Text style={styles.buttonText}>Ler notícia completa</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#222',
    marginBottom: 8,
  },
  source: {
    fontSize: 14,
    color: '#888',
    marginBottom: 16,
  },
  content: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#1e90ff',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 40,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
