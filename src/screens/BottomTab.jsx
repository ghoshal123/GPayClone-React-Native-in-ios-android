import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import YouScreen from '../screens/YouScreen';
import MoneyScreen from '../screens/MoneyScreen';
import HomeScreen from '../screens/HomeScreen';

const TABS = [
  { label: 'Home', icon: 'home-outline' },
  { label: 'Money', icon: 'wallet-outline' },
  { label: 'You', icon: 'person-outline' },
];

const AnimatedBottomTabs = () => {
  const { width } = useWindowDimensions();
  const TAB_WIDTH = width / TABS.length;

  const [activeTab, setActiveTab] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;

  /* ---------- HANDLE ORIENTATION CHANGE ---------- */
  useEffect(() => {
    translateX.setValue(activeTab * TAB_WIDTH);
  }, [width]);

  /* ---------- SWITCH TAB ---------- */
  const switchTab = (index) => {
    setActiveTab(index);
    Animated.spring(translateX, {
      toValue: index * TAB_WIDTH,
      useNativeDriver: true,
      damping: 18,
      stiffness: 140,
    }).start();
  };

  /* ---------- RENDER SCREEN ---------- */
  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return (
          // <View style={styles.placeholder}>
          //   <Text style={styles.placeholderText}>Home Screen</Text>
          // </View>
          <HomeScreen />
        );
      case 1:
        return (
          <MoneyScreen />
          // <View style={styles.placeholder}>
          //   <Text style={styles.placeholderText}>Money Screen</Text>
          // </View>
        );
      default:
        return <YouScreen />;
    }
  };

  return (
    <View style={styles.container}>
      {/* ================= CONTENT ================= */}
      <View style={styles.content}>{renderContent()}</View>

      {/* ================= TAB BAR ================= */}
      <View style={styles.tabBar}>
        {/* Animated Indicator */}
        <Animated.View
          style={[
            styles.indicator,
            {
              width: TAB_WIDTH,
              transform: [{ translateX }],
            },
          ]}
        />

        {TABS.map((tab, index) => {
          const isActive = activeTab === index;

          return (
            <TouchableOpacity
              key={tab.label}
              style={[styles.tab, { width: TAB_WIDTH }]}
              onPress={() => switchTab(index)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={tab.icon}
                size={22}
                color={isActive ? '#2563EB' : '#9CA3AF'}
              />
              <Text
                style={[
                  styles.label,
                  isActive && styles.activeLabel,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default AnimatedBottomTabs;

const styles = StyleSheet.create({
  /* ================= ROOT ================= */
  container: {
    flex: 1,
    backgroundColor: '#0B0B0B',
  },

  content: {
    flex: 1,
  },

  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },

  /* ================= TAB BAR ================= */
  tabBar: {
    flexDirection: 'row',
    height: 64,
    borderTopWidth: 0.5,
    borderTopColor: '#2A2A2A',
    backgroundColor: '#0B0B0B',
    position: 'relative',
  },

  tab: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  label: {
    fontSize: 12,
    marginTop: 2,
    color: '#9CA3AF',
  },

  activeLabel: {
    color: '#2563EB',
    fontWeight: '600',
  },

  indicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    backgroundColor: '#2563EB',
    borderRadius: 2,
  },
});
