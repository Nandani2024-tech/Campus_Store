import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.container}>
          <View style={styles.bannerCard}>
            <Image source={{ uri: category.image }} style={styles.bannerImage} />
            <View style={styles.bannerContent}>
              <Text style={styles.categoryLabel}>CampusStore Department</Text>
              <Text style={styles.categoryName}>{category.name}</Text>
            </View>
          </View>

          <View style={styles.noticeCard}>
            <Text style={styles.noticeHeading}>Products Coming Next</Text>
            <Text style={styles.noticeBody}>
              Items stocked under {category.name} at North Block Campus will appear here in the next update.
            </Text>
          </View>
        </View>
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
    marginBottom: 14,
  },
  bannerImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
    backgroundColor: '#EAE6DC',
  },
  bannerContent: {
    padding: 18,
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
  noticeCard: {
    backgroundColor: '#EFECE3',
    borderColor: '#DDD6C7',
    borderWidth: 1,
    borderRadius: 14,
    padding: 18,
  },
  noticeHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1B3B6F',
    marginBottom: 6,
  },
  noticeBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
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
