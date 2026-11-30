import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.brandBlock}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>
        <View style={styles.locationBadge}>
          <Text style={styles.locationText}>North Block Campus</Text>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search notebooks, snacks, bottles..."
          placeholderTextColor="#64748B"
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.sectionTitle}>Shop by Category</Text>

        <View style={styles.introCard}>
          <Text style={styles.introText}>
            Browse study stationery, lab gear, insulated bottles, and campus snacks stocked right at North Block. Category cards will appear here soon so you can jump straight to the essentials you need between lectures.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoHeading}>Campus Pickup Desk</Text>
          <Text style={styles.infoBody}>
            Collect reserved essentials at the Ground Floor Commons counter in North Block. Open Monday through Friday from 8:30 AM to 6:00 PM with a valid student card.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoHeading}>Between-Class Convenience</Text>
          <Text style={styles.infoBody}>
            Every shelf in CampusStore is curated for quick walks between buildings, late library sessions, and morning lab check-ins without leaving campus grounds.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoHeading}>Built for Semester Needs</Text>
          <Text style={styles.infoBody}>
            From ruled lecture pads and scientific calculators to warm varsity fleece and reusable coffee tumblers, check back as each campus department goes live.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F4EE',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  brandBlock: {
    flex: 1,
    paddingRight: 12,
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#14213D',
  },
  tagline: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  locationBadge: {
    backgroundColor: '#E5ECF6',
    borderColor: '#C5D5EA',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B3B6F',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderColor: '#CBD5E1',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#14213D',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 28,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#14213D',
    marginBottom: 12,
  },
  introCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2DDD2',
    borderWidth: 1,
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
  },
  introText: {
    fontSize: 15,
    lineHeight: 23,
    color: '#1E293B',
  },
  infoCard: {
    backgroundColor: '#EFECE3',
    borderColor: '#DDD6C7',
    borderWidth: 1,
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
  },
  infoHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B3B6F',
    marginBottom: 6,
  },
  infoBody: {
    fontSize: 14,
    lineHeight: 21,
    color: '#334155',
  },
});
