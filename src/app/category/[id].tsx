import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAddProduct(product: Product) {
    Alert.alert(product.name, 'Cart is coming soon');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.bannerCard}>
            <Image source={{ uri: category.image }} style={styles.bannerImage} />
            <View style={styles.bannerContent}>
              <Text style={styles.categoryLabel}>CampusStore Department</Text>
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.productCount}>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'product' : 'products'}
              </Text>
            </View>
          </View>

          {categoryProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={handleAddProduct}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.container}>
          <View style={styles.notFoundCard}>
            <Text style={styles.notFoundHeading}>Category not found</Text>
            <Text style={styles.notFoundBody}>
              We could not find a campus category matching this link. Head back to Home to pick an available department.
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.backButtonPressed,
              ]}
              onPress={() => {
                if (router.canGoBack()) {
                  router.back();
                } else {
                  router.replace('/');
                }
              }}
              accessibilityRole="button"
              accessibilityLabel="Back to CampusStore Home"
            >
              <Text style={styles.backButtonText}>Back to Home</Text>
            </Pressable>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F4EE',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  bannerCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2DDD2',
    borderWidth: 1,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 16,
  },
  bannerImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
    backgroundColor: '#EAE6DC',
  },
  bannerContent: {
    padding: 16,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B3B6F',
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#14213D',
  },
  productCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginTop: 4,
  },
  notFoundCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2DDD2',
    borderWidth: 1,
    borderRadius: 14,
    padding: 20,
  },
  notFoundHeading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#14213D',
    marginBottom: 8,
  },
  notFoundBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: '#1B3B6F',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  backButtonPressed: {
    opacity: 0.85,
  },
  backButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
