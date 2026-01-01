import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import  Ionicons  from '@react-native-vector-icons/ionicons';

export default function YouScreen() {

  /* ---------- PAYMENT ITEM ---------- */
  const paymentItem = (icon, title, subtitle) => (
    <TouchableOpacity style={styles.paymentItem}>
      <View style={styles.paymentIcon}>
        <Ionicons name={icon} size={22} color="#60A5FA" />
      </View>
      <Text style={styles.paymentTitle} numberOfLines={2}>
        {title}
      </Text>
      <Text style={styles.paymentSub} numberOfLines={2}>
        {subtitle}
      </Text>
    </TouchableOpacity>
  );

  /* ---------- LIST ITEM ---------- */
  const listItem = (icon, title, subtitle) => (
    <TouchableOpacity style={styles.listItem}>
      <View style={styles.listIconWrap}>
        <Ionicons name={icon} size={22} color="#60A5FA" />
      </View>

      <View style={styles.listTextWrap}>
        <Text style={styles.listTitle}>{title}</Text>
        {subtitle ? (
          <Text style={styles.listSub} numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* ================= PROFILE HEADER ================= */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.name} numberOfLines={1}>
            Rakesh Sharma
          </Text>
          <Text style={styles.upi} numberOfLines={1}>
            UPI ID: rakeshsharma198@oksbi
          </Text>
          <Text style={styles.mobile}>9425681124</Text>

          <TouchableOpacity style={styles.upiBadge}>
            <Ionicons name="checkmark-circle" size={16} color="#2563EB" />
            <Text style={styles.upiBadgeText}>UPI number</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.profileWrap}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/300' }}
            style={styles.profileImg}
          />
          <View style={styles.qrBadge}>
            <Ionicons name="qr-code" size={16} color="#fff" />
          </View>
        </View>
      </View>

      {/* ================= ACTION BUTTONS ================= */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={[styles.actionBtn, styles.reward]}>
          <Ionicons name="gift-outline" size={20} color="#E9D5FF" />
          <View style={styles.actionText}>
            <Text style={styles.actionTitle}>1 reward</Text>
            <Text style={styles.actionSub}>View now</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionBtn, styles.refer]}>
          <Ionicons name="people-outline" size={20} color="#A7F3D0" />
          <View style={styles.actionText}>
            <Text style={styles.actionTitle}>Get ₹201</Text>
            <Text style={styles.actionSub}>Refer a friend</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* ================= PAYMENT CARD ================= */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Set up payment methods</Text>
        <View style={styles.paymentRow}>
          {paymentItem('business-outline', 'Bank account', '1 account')}
          {paymentItem('card-outline', 'RuPay credit card', 'Pay with UPI')}
          {paymentItem('flash-outline', 'UPI Lite', 'Pay PIN-free')}
        </View>
      </View>

      {/* ================= LIST ================= */}
      {listItem('qr-code-outline', 'Your QR code', 'Use to receive money from any UPI app')}
      {listItem('repeat-outline', 'Autopay', 'No pending requests')}
      {listItem('heart', 'UPI Circle', 'Help people you trust make UPI payments')}
      {listItem('settings', 'Settings')}
      {listItem('person', 'Manage Google Account')}
      {listItem('globe', 'Language', 'English')}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0B0B',
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  /* ================= HEADER ================= */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },

  headerLeft: {
    flex: 1,
    paddingRight: 12,
  },

  name: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  upi: {
    color: '#D1D5DB',
    marginTop: 6,
  },

  mobile: {
    color: '#D1D5DB',
    marginTop: 2,
  },

  upiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E3A8A',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 8,
  },

  upiBadgeText: {
    color: '#BFDBFE',
    marginLeft: 6,
    fontSize: 12,
  },

  profileWrap: {
    position: 'relative',
  },

  profileImg: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },

  qrBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: '#2563EB',
    padding: 6,
    borderRadius: 14,
  },

  /* ================= ACTION BUTTONS ================= */
  actionRow: {
    flexDirection: 'row',
    marginTop: 24,
  },

  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    padding: 14,
    borderRadius: 20,
    minHeight: 64,
  },

  actionText: {
    marginLeft: 8,
  },

  reward: {
    backgroundColor: '#4C1D95',
    marginRight: 8,
  },

  refer: {
    backgroundColor: '#064E3B',
    marginLeft: 8,
  },

  actionTitle: {
    color: '#fff',
    fontWeight: '600',
  },

  actionSub: {
    color: '#D1FAE5',
    fontSize: 12,
  },

  /* ================= PAYMENT ================= */
  card: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginTop: 24,
  },

  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },

  paymentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  paymentItem: {
    width: '32%',
    minWidth: 90,
    alignItems: 'center',
    marginBottom: 16,
  },

  paymentIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },

  paymentTitle: {
    color: '#fff',
    fontSize: 13,
    textAlign: 'center',
  },

  paymentSub: {
    color: '#9CA3AF',
    fontSize: 11,
    textAlign: 'center',
  },

  /* ================= LIST ================= */
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 0.5,
    borderColor: '#333',
  },

  listIconWrap: {
    width: 36,
    alignItems: 'center',
  },

  listTextWrap: {
    flex: 1,
    marginLeft: 12,
  },

  listTitle: {
    color: '#fff',
    fontSize: 15,
  },

  listSub: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 2,
  },
});
