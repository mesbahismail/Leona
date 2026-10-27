import * as React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

/**
 * iOS status bar + home indicator, drawn only on web so the browser preview
 * looks like the iPhone it was designed for. Native devices draw their own.
 */
export function DeviceChrome() {
  if (Platform.OS !== 'web') return null;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={styles.statusBar}>
        <View style={styles.side}>
          <Text style={styles.time}>9:41</Text>
          <Svg width={14} height={14} viewBox="0 0 24 24" style={{ marginLeft: 4 }}>
            <Path d="M21 3 3 10.5l7.5 2.6L13 21z" fill="#fff" />
          </Svg>
        </View>
        <View style={[styles.side, { justifyContent: 'flex-end', gap: 7 }]}>
          <Svg width={19} height={12} viewBox="0 0 19 12">
            <Rect x="0" y="7.5" width="3.2" height="4.5" rx="1" fill="#fff" />
            <Rect x="5" y="5" width="3.2" height="7" rx="1" fill="#fff" />
            <Rect x="10" y="2.5" width="3.2" height="9.5" rx="1" fill="#fff" opacity={0.35} />
            <Rect x="15" y="0" width="3.2" height="12" rx="1" fill="#fff" opacity={0.35} />
          </Svg>
          <Svg width={17} height={12} viewBox="0 0 17 12">
            <Path
              d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2A10.6 10.6 0 0 0 8.5.6 10.6 10.6 0 0 0 1 3.6l1.2 1.2a8.9 8.9 0 0 1 6.3-2.5Zm0 3.4c1.5 0 2.9.6 3.9 1.5l1.2-1.2a7.3 7.3 0 0 0-10.2 0l1.2 1.2c1-.9 2.4-1.5 3.9-1.5Zm0 3.4c.6 0 1.1.2 1.5.6L8.5 11.2 7 9.7c.4-.4.9-.6 1.5-.6Z"
              fill="#fff"
            />
          </Svg>
          <View style={styles.battery}>
            <View style={styles.batteryFill}>
              <Text style={styles.batteryText}>32</Text>
            </View>
            <View style={styles.batteryCap} />
          </View>
        </View>
      </View>
      <View style={styles.homeIndicator} />
    </View>
  );
}

const styles = StyleSheet.create({
  statusBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 54,
    paddingTop: 14,
    paddingHorizontal: 36,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 100,
  },
  side: { flexDirection: 'row', alignItems: 'center', width: 110 },
  time: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
    letterSpacing: -0.4,
  },
  battery: { flexDirection: 'row', alignItems: 'center' },
  batteryFill: {
    width: 25,
    height: 13,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 8,
    borderLeftColor: '#f5c33b',
  },
  batteryText: {
    position: 'absolute',
    left: -6,
    right: 0,
    textAlign: 'center',
    color: '#000',
    fontSize: 10,
    fontWeight: '700',
    fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  },
  batteryCap: { width: 1.5, height: 4, marginLeft: 1, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.4)' },
  homeIndicator: {
    position: 'absolute',
    bottom: 8,
    alignSelf: 'center',
    width: 134,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#fff',
    zIndex: 100,
  },
});
