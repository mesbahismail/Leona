import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * On the web preview the app is drawn inside an iPhone 15 Pro frame, so we fake
 * the device's safe-area insets there. Native devices use the real ones.
 */
export const WEB_DEVICE_INSETS = { top: 59, bottom: 34, left: 0, right: 0 };

export function useInsets() {
  const insets = useSafeAreaInsets();
  return Platform.OS === 'web' ? WEB_DEVICE_INSETS : insets;
}
