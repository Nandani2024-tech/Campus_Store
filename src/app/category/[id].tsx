import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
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

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFoundContainer}>
          <View style={styles.notFoundCard}>
            <View style={styles.notFoundBadge}>
              <Text style={styles.notFoundBadgeText}>Unknown Category</Text>
            </View>
            <Text style={styles.notFoundHeading}>Category not found</Text>
            <Text style={styles.notFoundBody}>
              No campus department matches this route. Return to Home to select an available CampusStore category.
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
      </SafeAreaView>
    );
  }

  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    Alert.alert(product.name, 'Cart is coming soon');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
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
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyHeading}>No products right now</Text>
            <Text style={styles.emptyBody}>
              This category has no items stocked at the moment. Check back soon as North Block shelves are updated.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F4EE',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12,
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
    height: 150,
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
  emptyCard: {
    backgroundColor: '#EFECE3',
    borderColor: '#DDD6C7',
    borderWidth: 1,
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
  },
  emptyHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B3B6F',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyBody: {
    fontSize: 14,
    lineHeight: 21,
    color: '#334155',
    textAlign: 'center',
  },
  notFoundContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  notFoundCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2DDD2',
    borderWidth: 1,
    borderRadius: 16,
    padding: 22,
  },
  notFoundBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 12,
  },
  notFoundBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#991B1B',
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
    marginBottom: 18,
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
