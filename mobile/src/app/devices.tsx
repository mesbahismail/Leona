import * as React from 'react';
import { ActionSheetIOS, Alert, Platform, View } from 'react-native';

import { AppHeader } from '@/components/leona/app-header';
import { DeviceRow } from '@/components/leona/device-row';
import { Fab } from '@/components/leona/fab';
import { PageTitle } from '@/components/leona/page-title';
import { Screen } from '@/components/leona/screen';
import { devices } from '@/lib/data';
import { useLeona } from '@/lib/store';

export default function DevicesScreen() {
  const { connected, toggleDevice } = useLeona();
  const [pairing, setPairing] = React.useState(false);

  const more = (id: string, name: string) => {
    const label = connected[id] ? 'Disconnect' : 'Connect';
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        { title: name, options: [label, 'Cancel'], cancelButtonIndex: 1, userInterfaceStyle: 'dark' },
        (i) => i === 0 && toggleDevice(id)
      );
    } else if (Platform.OS === 'web') {
      toggleDevice(id);
    } else {
      Alert.alert(name, undefined, [{ text: 'Cancel', style: 'cancel' }, { text: label, onPress: () => toggleDevice(id) }]);
    }
  };

  return (
    <Screen scroll>
      <AppHeader title="Profile" />
      <PageTitle title="My devices">
        <Fab label={pairing ? 'Done' : 'Add device'} onPress={() => setPairing((p) => !p)} />
      </PageTitle>
      <View className="mt-[5px] px-4">
        {devices.map((d, i) => (
          <DeviceRow
            key={d.id}
            size="lg"
            last={i === devices.length - 1}
            device={d}
            action={pairing ? { connected: !!connected[d.id], onPress: () => toggleDevice(d.id) } : undefined}
            onMore={() => more(d.id, d.name)}
          />
        ))}
      </View>
    </Screen>
  );
}
