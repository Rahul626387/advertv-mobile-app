// import 'react-native-gesture-handler';
// import React from 'react';
// import {NavigationContainer,DefaultTheme} from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import DeviceRegistrationScreen from './src/screens/DeviceRegistrationScreen';
// import DeviceConnectionScreen from './src/screens/DeviceConnectionScreen';
// import MediaSyncScreen from './src/screens/MediaSyncScreen';
// import AdvertisementPlayerScreen from './src/screens/AdvertisementPlayerScreen';
// import NoAdvertisementScreen from './src/screens/NoAdvertisementScreen';
// import OfflineScreen from './src/screens/OfflineScreen';
// import DeviceSettingsScreen from './src/screens/DeviceSettingsScreen';
// import {colors} from './src/theme';

// const Stack=createNativeStackNavigator();
// const navTheme={...DefaultTheme,colors:{...DefaultTheme.colors,background:colors.background}};
// export default function App(){
//  return <NavigationContainer theme={navTheme}>
//   <Stack.Navigator initialRouteName="DeviceRegistration" screenOptions={{
//    headerShown:false,animation:'fade',contentStyle:{backgroundColor:colors.background}
//   }}>
//    <Stack.Screen name="DeviceRegistration" component={DeviceRegistrationScreen}/>
//    <Stack.Screen name="DeviceConnection" component={DeviceConnectionScreen}/>
//    <Stack.Screen name="MediaSync" component={MediaSyncScreen}/>
//    <Stack.Screen name="AdvertisementPlayer" component={AdvertisementPlayerScreen}/>
//    <Stack.Screen name="NoAdvertisement" component={NoAdvertisementScreen}/>
//    <Stack.Screen name="Offline" component={OfflineScreen}/>
//    <Stack.Screen name="DeviceSettings" component={DeviceSettingsScreen}/>
//   </Stack.Navigator>
//  </NavigationContainer>;
// }




// import 'react-native-gesture-handler';

// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   ActivityIndicator,
//   StyleSheet,
// } from 'react-native';

// import {
//   NavigationContainer,
//   DefaultTheme,
// } from '@react-navigation/native';

// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import DeviceRegistrationScreen from './src/screens/DeviceRegistrationScreen';
// import DeviceConnectionScreen from './src/screens/DeviceConnectionScreen';
// import MediaSyncScreen from './src/screens/MediaSyncScreen';
// import AdvertisementPlayerScreen from './src/screens/AdvertisementPlayerScreen';
// import NoAdvertisementScreen from './src/screens/NoAdvertisementScreen';
// import OfflineScreen from './src/screens/OfflineScreen';
// import DeviceSettingsScreen from './src/screens/DeviceSettingsScreen';

// import { colors } from './src/theme';
// import {
//   getPairCode,
//   checkPairStatus,
// } from './src/services/device';

// const Stack = createNativeStackNavigator();

// const navTheme = {
//   ...DefaultTheme,
//   colors: {
//     ...DefaultTheme.colors,
//     background: colors.background,
//   },
// };

// export default function App() {
//   const [initialRoute, setInitialRoute] = useState(null);

//   useEffect(() => {
//     let mounted = true;

//     const initializeApp = async () => {
//       try {
//         // 1. Check saved pairing code
//         const pairCode = await getPairCode();

//         // 2. First time registration
//         if (!pairCode) {
//           if (mounted) {
//             setInitialRoute('DeviceRegistration');
//           }
//           return;
//         }

//         // 3. Check pairing status from backend
//         try {
//           const status = await checkPairStatus(pairCode);

//           if (!mounted) return;

//           if (status.is_paired) {
//             // Already approved: sync advertisements
//             setInitialRoute('MediaSync');
//           } else {
//             // Waiting for admin approval
//             setInitialRoute('DeviceConnection');
//           }
//         } catch (error) {
//           // Server unavailable: open connection screen
//           // It can retry pairing status.
//           if (mounted) {
//             setInitialRoute('DeviceConnection');
//           }
//         }
//       } catch (error) {
//         if (mounted) {
//           setInitialRoute('DeviceRegistration');
//         }
//       }
//     };

//     initializeApp();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   // Startup loading screen
//   if (!initialRoute) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color={colors.red} />

//         <Text style={styles.loadingTitle}>
//           AdverTV
//         </Text>

//         <Text style={styles.loadingText}>
//           Checking your TV connection...
//         </Text>
//       </View>
//     );
//   }

//   return (
//     <NavigationContainer theme={navTheme}>
//       <Stack.Navigator
//         initialRouteName={initialRoute}
//         screenOptions={{
//           headerShown: false,
//           animation: 'fade',
//           contentStyle: {
//             backgroundColor: colors.background,
//           },
//         }}
//       >
//         <Stack.Screen
//           name="DeviceRegistration"
//           component={DeviceRegistrationScreen}
//         />

//         <Stack.Screen
//           name="DeviceConnection"
//           component={DeviceConnectionScreen}
//         />

//         <Stack.Screen
//           name="MediaSync"
//           component={MediaSyncScreen}
//         />

//         <Stack.Screen
//           name="AdvertisementPlayer"
//           component={AdvertisementPlayerScreen}
//         />

//         <Stack.Screen
//           name="NoAdvertisement"
//           component={NoAdvertisementScreen}
//         />

//         <Stack.Screen
//           name="Offline"
//           component={OfflineScreen}
//         />

//         <Stack.Screen
//           name="DeviceSettings"
//           component={DeviceSettingsScreen}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// const styles = StyleSheet.create({
//   loadingContainer: {
//     flex: 1,
//     backgroundColor: colors.background,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   loadingTitle: {
//     color: colors.text,
//     fontSize: 28,
//     fontWeight: '900',
//     marginTop: 20,
//   },

//   loadingText: {
//     color: colors.muted,
//     fontSize: 15,
//     marginTop: 8,
//   },
// });


// new code 

import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  View,
  StyleSheet,
  Text,
} from "react-native";

import {
  NavigationContainer,
  DefaultTheme,
} from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import DeviceRegistrationScreen from "./src/screens/DeviceRegistrationScreen";
import DeviceConnectionScreen from "./src/screens/DeviceConnectionScreen";
import MediaSyncScreen from "./src/screens/MediaSyncScreen";
import AdvertisementPlayerScreen from "./src/screens/AdvertisementPlayerScreen";
import NoAdvertisementScreen from "./src/screens/NoAdvertisementScreen";
import OfflineScreen from "./src/screens/OfflineScreen";
import DeviceSettingsScreen from "./src/screens/DeviceSettingsScreen";

// Device services
import {
  getDeviceUuid,
  getPairCode,
  checkPairStatus,
} from "./src/services/device";

// Socket hook
import useTVSocket from "./src/hooks/useTVSocket";

const Stack = createNativeStackNavigator();

const App = () => {
  const [initialRoute, setInitialRoute] = useState(null);
  const [deviceUUID, setDeviceUUID] = useState(null);
  const [isPaired, setIsPaired] = useState(false);

  // Socket connection
  useTVSocket(isPaired ? deviceUUID : null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Get existing device UUID
      const uuid = await getDeviceUuid();
      setDeviceUUID(uuid);

      // Check pair code
      const pairCode = await getPairCode();

      if (!pairCode) {
        setIsPaired(false);
        setInitialRoute("DeviceRegistration");
        return;
      }

      // Check device pairing status
      const response = await checkPairStatus(pairCode);

      if (response?.is_paired) {
        setIsPaired(true);
        setInitialRoute("MediaSync");
      } else {
        setIsPaired(false);
        setInitialRoute("DeviceConnection");
      }
    } catch (error) {
      console.log("App initialization error:", error?.message);

      setIsPaired(false);
      setInitialRoute("DeviceConnection");
    }
  };

  if (!initialRoute) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#EF4444" />

        <Text style={styles.loadingText}>
          Starting AdverTV Player...
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: "#08090D",
        },
      }}
    >
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{
          headerShown: false,
          animation: "fade",
          contentStyle: {
            backgroundColor: "#08090D",
          },
        }}
      >
        <Stack.Screen
          name="DeviceRegistration"
          component={DeviceRegistrationScreen}
        />

        <Stack.Screen
          name="DeviceConnection"
          component={DeviceConnectionScreen}
        />

        <Stack.Screen
          name="MediaSync"
          component={MediaSyncScreen}
        />

        <Stack.Screen
          name="AdvertisementPlayer"
          component={AdvertisementPlayerScreen}
        />

        <Stack.Screen
          name="NoAdvertisement"
          component={NoAdvertisementScreen}
        />

        <Stack.Screen
          name="Offline"
          component={OfflineScreen}
        />

        <Stack.Screen
          name="DeviceSettings"
          component={DeviceSettingsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#08090D",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "#FFFFFF",
    marginTop: 15,
    fontSize: 15,
  },
});

export default App;