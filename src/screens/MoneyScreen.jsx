import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import  Ionicons  from '@react-native-vector-icons/ionicons';

const { width } = Dimensions.get('window');
const CARD_RADIUS = 16;

/* ------------------ Dummy Transactions ------------------ */
const transactions = [
  {
    id: '1',
    name: 'Rahul Siva Pani',
    amount: 323,
    type: 'debit',
    icon: 'home-outline',
  },
  {
    id: '2',
    name: 'Electricity Bill',
    amount: 1250,
    type: 'debit',
    icon: 'flash-outline',
  },
];

const MoneyScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.header}>Money</Text>

        {/* Account Card */}
        <View style={styles.card}>
          <View>
            <Text style={styles.bankName}>State Bank of India</Text>
            <Text style={styles.subText}>•••• 3597 · Savings account</Text>
          </View>

          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabel}>Check balance</Text>
            <Text style={styles.balance}>₹743</Text>
          </View>
        </View>

        {/* CIBIL Score */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>CIBIL score</Text>
          <Text style={styles.subText}>Tap for full report</Text>
        </View>

        {/* Credit Section */}
        <Text style={styles.sectionHeader}>Credit for you</Text>

        <View style={styles.row}>
          <CreditCard title="Personal loan" subtitle="Up to ₹10 lakh" />
          <CreditCard
            title="Gold loan"
            subtitle="Interest starting at 0.96% monthly"
          />
        </View>

        {/* Transaction History */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Transaction history</Text>
            <TouchableOpacity>
              <Text style={styles.link}>See all</Text>
            </TouchableOpacity>
          </View>

          {transactions.map(item => (
            <View key={item.id} style={styles.transaction}>
              <Ionicons name={item.icon} size={22} color="#fff" />

              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.transactionText}>{item.name}</Text>
                <Text style={styles.subText}>Paid</Text>
              </View>

              <Text style={styles.debitAmount}>₹{item.amount}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

/* ------------------ Components ------------------ */

const CreditCard = ({ title, subtitle }) => (
  <View style={styles.creditCard}>
    <Text style={styles.creditTitle}>{title}</Text>
    <Text style={styles.subText}>{subtitle}</Text>
    <Text style={styles.link}>Apply</Text>
  </View>
);

const TabItem = ({ icon, label, active }) => (
  <View style={styles.tabItem}>
    <Ionicons
      name={icon}
      size={22}
      color={active ? '#ff6f00' : '#777'}
    />
    <Text style={[styles.tabLabel, active && { color: '#ff6f00' }]}>{label}</Text>
  </View>
);

/* ------------------ Styles ------------------ */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Dark background
  },

  header: {
    fontSize: 26,
    fontWeight: '700',
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 16,
    color: '#fff',
  },

  card: {
    backgroundColor: '#1E1E1E', // Dark card
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: CARD_RADIUS,
  },

  bankName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },

  subText: {
    fontSize: 13,
    color: '#aaa',
    marginTop: 4,
  },

  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },

  balanceLabel: {
    color: '#aaa',
  },

  balance: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },

  sectionHeader: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 16,
    marginBottom: 8,
    color: '#fff',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    flexWrap: 'wrap',
  },

  creditCard: {
    width: width / 2 - 24,
    backgroundColor: '#2A2A2A', // Darker card
    padding: 16,
    borderRadius: CARD_RADIUS,
    marginBottom: 16,
  },

  creditTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },

  link: {
    color: '#1a73e8',
    fontWeight: '500',
    marginTop: 8,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  transaction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },

  transactionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
  },

  debitAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ff5252',
  },

  bottomTab: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
    borderTopWidth: 1,
    borderColor: '#333',
    paddingVertical: 10,
  },

  tabItem: {
    flex: 1,
    alignItems: 'center',
  },

  tabLabel: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
});

export default MoneyScreen;
