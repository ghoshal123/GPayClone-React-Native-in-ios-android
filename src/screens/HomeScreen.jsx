import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Image,
} from 'react-native';
import  Ionicons  from '@react-native-vector-icons/ionicons';

const { width } = Dimensions.get('window');

const BG = '#000';
const CARD = '#1c1f24';
const BLUE = '#1a73e8';
const MUTED = '#9aa0a6';
const HEADER_ITEM_SIZE = 44;

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* 🔍 Header */}
        <View style={styles.header}>
          <View style={styles.search}>
            <Ionicons name="search" size={18} color={MUTED} />
            <Text style={styles.searchText}>
              Pay by name or phone number
            </Text>
          </View>

          <Image
            source={{ uri: 'https://i.pravatar.cc/300' }}
            style={styles.profileImg}
          />
        </View>

        {/* 🎁 Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>
            End 2025 with up to ₹2,025 cashback
          </Text>
          <Text style={styles.bannerLink}>Join now ➡️</Text>
        </View>

        {/* ⚡ Quick Actions */}
        <View style={styles.quickRow}>
          <Quick icon="qr-code-outline" label="Scan QR" />
          <Quick icon="cash-outline" label="Pay" />
          <Quick icon="business-outline" label="Bank Transfer" />
          <Quick icon="phone-portrait-outline" label="Recharge" />
        </View>

        {/* 👥 People */}
        <Section title="People" />
        <PeopleGrid />

        {/* 💡 Bills & Charges */}
        <Section title="Bills & Charges" right="Manage" />
        <BillsGrid />

        {/* 🏪 Businesses */}
        <Section title="Businesses" />
        <BusinessGrid />

        {/* 🎁 Gift Cards & More */}
        <Section title="Gift Cards & More" />
        <View style={styles.row}>
          <InfoCard title="Subscriptions" desc="OTT & services" />
          <InfoCard title="Gift Cards" desc="Top brands" />
        </View>

        {/* 🏆 Offers & Rewards */}
        <Section title="Offers & Rewards" />
        <View style={styles.iconRow}>
          <Circle icon="trophy-outline" label="Rewards" />
          <Circle icon="pricetag-outline" label="Offers" />
          <Circle icon="people-outline" label="Referrals" />
        </View>

        <View style={styles.offer}>
          <Text style={styles.offerTitle}>Invite friends & earn ₹21</Text>
          <Text style={styles.offerDesc}>
            Earn rewards when friends join
          </Text>
        </View>

        {/* 💰 Manage Your Money */}
        <Section title="Manage Your Money" />
        <View style={styles.row}>
          <InfoCard title="Personal Loan" desc="Up to ₹10 lakh" />
          <InfoCard title="Gold Loan" desc="Starting at 0.96%" />
        </View>

        {/* 🔗 Links */}
        <ListItem text="Check your CIBIL score" />
        <ListItem text="See transaction history" />
        <ListItem text="Check bank balance" />

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

/* ---------------- COMPONENTS ---------------- */

const Section = ({ title, right }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {right && <Text style={styles.sectionLink}>{right}</Text>}
  </View>
);

const Quick = ({ icon, label }) => (
  <View style={styles.quick}>
    <View style={styles.quickIcon}>
      <Ionicons name={icon} size={22} color={BLUE} />
    </View>
    <Text style={styles.quickText}>{label}</Text>
  </View>
);

const PeopleGrid = () => {
  const people = ['Rahul', 'Amit', 'Vikas', 'Neha', 'Rohit', 'Manish', 'Gaurav', 'More'];

  return (
    <View style={styles.grid}>
      {people.map(name => (
        <View key={name} style={styles.gridItem}>
          <View style={styles.peopleIcon}>
            <Text style={styles.peopleText}>{name[0]}</Text>
          </View>
          <Text style={styles.gridText}>{name}</Text>
        </View>
      ))}
    </View>
  );
};

const BillsGrid = () => {
  const bills = [
    'Electricity',
    'FASTag',
    'Mobile',
    'DTH',
    'Broadband',
    'Water',
    'Gas',
    'More',
  ];

  return (
    <View style={styles.grid}>
      {bills.map(item => (
        <View key={item} style={styles.gridItem}>
          <View style={styles.billIcon}>
            <Ionicons name="flash-outline" size={18} color={BLUE} />
          </View>
          <Text style={styles.gridText}>{item}</Text>
        </View>
      ))}
    </View>
  );
};

const BusinessGrid = () => {
  const businesses = [
    'Amazon',
    'Flipkart',
    'Swiggy',
    'Zomato',
    'Uber',
    'IRCTC',
    'Jio',
    'More',
  ];

  return (
    <View style={styles.grid}>
      {businesses.map(item => (
        <View key={item} style={styles.gridItem}>
          <View style={styles.billIcon}>
            <Ionicons name="storefront-outline" size={18} color={BLUE} />
          </View>
          <Text style={styles.gridText}>{item}</Text>
        </View>
      ))}
    </View>
  );
};

const Circle = ({ icon, label }) => (
  <View style={{ alignItems: 'center' }}>
    <View style={styles.circleIcon}>
      <Ionicons name={icon} size={22} color={BLUE} />
    </View>
    <Text style={styles.circleText}>{label}</Text>
  </View>
);

const InfoCard = ({ title, desc }) => (
  <View style={styles.infoCard}>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardDesc}>{desc}</Text>
  </View>
);

const ListItem = ({ text }) => (
  <View style={styles.listItem}>
    <Text style={styles.listText}>{text}</Text>
    <Ionicons name="chevron-forward" size={18} color={MUTED} />
  </View>
);

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 12,
  },

  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD,
    height: HEADER_ITEM_SIZE,
    paddingHorizontal: 16,
    borderRadius: HEADER_ITEM_SIZE / 2,
  },

  searchText: { color: MUTED, marginLeft: 10 },

  profileImg: {
    width: HEADER_ITEM_SIZE,
    height: HEADER_ITEM_SIZE,
    borderRadius: HEADER_ITEM_SIZE / 2,
    marginLeft: 12,
    borderWidth: 0.5,
    borderColor: '#2a2a2a',
  },

  banner: {
    backgroundColor: CARD,
    margin: 16,
    padding: 16,
    borderRadius: 16,
  },

  bannerTitle: { color: '#fff', fontSize: 17, fontWeight: '600' },
  bannerLink: { color: BLUE, marginTop: 8 },

  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginVertical: 28,
  },

  quick: { alignItems: 'center' },

  quickIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickText: { color: '#fff', fontSize: 12, marginTop: 6 },

  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 32,
    marginBottom: 12,
  },

  sectionTitle: { color: '#fff', fontSize: 20, fontWeight: '600' },
  sectionLink: { color: BLUE },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
  },

  gridItem: {
    width: '25%',
    alignItems: 'center',
    marginBottom: 24,
  },

  billIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },

  peopleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2a2a2a',
    alignItems: 'center',
    justifyContent: 'center',
  },

  peopleText: { color: '#fff', fontSize: 16, fontWeight: '600' },

  gridText: {
    color: '#fff',
    fontSize: 11,
    marginTop: 6,
    textAlign: 'center',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 12,
  },

  infoCard: {
    backgroundColor: CARD,
    width: width / 2 - 24,
    padding: 16,
    borderRadius: 16,
  },

  cardTitle: { color: '#fff', fontSize: 15, fontWeight: '600' },
  cardDesc: { color: MUTED, marginTop: 6 },

  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 16,
  },

  circleIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },

  circleText: { color: '#fff', fontSize: 12, marginTop: 6 },

  offer: {
    backgroundColor: CARD,
    margin: 16,
    padding: 16,
    borderRadius: 16,
  },

  offerTitle: { color: '#fff', fontSize: 16, fontWeight: '600' },
  offerDesc: { color: MUTED, marginTop: 6 },

  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 0.5,
    borderColor: '#2a2a2a',
  },

  listText: { color: '#fff', fontSize: 15 },
});

export default HomeScreen;
