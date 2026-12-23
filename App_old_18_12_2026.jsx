
// import React, { useEffect, useRef,useState } from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";
// import Orientation from "react-native-orientation-locker";
// import WebViewScreen from "./src/components/screens/WebViewScreen";
// import PairScreen from "./src/components/screens/PairScreen";
// import TVVideoPlayer01 from "./src/components/screens/TVVideoPlayer01";
// import VideoPlayerScreen from "./src/components/VideoPlayerScreen";
// import HomeScreen from "./src/components/HomeScreen";
// import SplashScreen from './src/components/screens/SplashScreen'
// import Advertisementvideo from './src/components/screens/Advertisementvideo'
// import Demovideoplayer from './src/components/screens/Demovideoplayer'
// import { ActivityIndicator, Text, View } from "react-native";
// import base_url from "./config/Apiurl";

// import NetInfo from "@react-native-community/netinfo";
// const Stack = createStackNavigator();

// export default function App() {
// const [isConnected, setIsConnected] = useState(true);
//   const [serverDown, setServerDown] = useState(false);
// const [checking, setChecking] = useState(true);

// const checkHealth = async () => {
//   try {
//     await axios.get(`${base_url}health`, {
//       timeout: 3000,
//     });

//     // ✅ Server OK
//     setServerDown(false);
//   } catch (error) {
//     // ❌ Server Down / Timeout
//     setServerDown(true);
//   } finally {
//     // ❗ only stop loader after first check
//     setChecking(false);
//   }
// };

// useEffect(() => {
//   checkHealth();

//   const interval = setInterval(() => {
//     checkHealth();
//   }, 10000); // every 10 sec

//   return () => clearInterval(interval);
// }, []);


// // ⏳ Initial Loading
// if (checking) {
//   return (
//     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//       <ActivityIndicator size="large" color="red" />
//       <Text style={{ marginTop: 10 }}>Checking server status...</Text>
//     </View>
//   );
// }

// // 🚧 Server Down Screen
// if (serverDown) {
//   return (
//     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//       <Text style={{ fontSize: 18, marginBottom: 6 }}>
//         🚧 Backend Server Down
//       </Text>
//       <Text style={{ color: "gray" }}>
//         Trying to reconnect...
//       </Text>
//       <ActivityIndicator style={{ marginTop: 15 }} color="red" />
//     </View>
//   );
// }

// useEffect(() => {
//   const unsubscribe = NetInfo.addEventListener(state => {
//     setIsConnected(state.isConnected);
//   });
//   return () => unsubscribe();
// }, []);

// if (!isConnected) {
//   return (
//     <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
//       <Text>📡 No Internet Connection</Text>
//     </View>
//   );
// }

 
//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="PairScreen" component={PairScreen} />
//         <Stack.Screen name="VideoPlayerScreen" component={Advertisementvideo} />
//         {/* <Stack.Screen name="VideoPlayerScreen" component={Demovideoplayer} /> */}
//         {/* <Stack.Screen name="VideoPlayerScreen" component={VideoPlayerScreen} /> */}
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }


// import React, { useEffect, useState, useRef } from "react";
// import { View, Text, ActivityIndicator } from "react-native";
// import axios from "axios";
// import NetInfo from "@react-native-community/netinfo";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";

// // 👉 Screens
// import Advertisementvideo from './src/components/screens/Advertisementvideo'
// import PairScreen from './src/components/screens/PairScreen'

// // 👉 API
// import { base_url } from "./config/apiurl";

// const Stack = createNativeStackNavigator();

// export default function App() {
//   const [checking, setChecking] = useState(true);
//   const [isConnected, setIsConnected] = useState(null); // null initially
//   const [serverDown, setServerDown] = useState(false);

//   const hasCheckedOnce = useRef(false);

//   // 🌐 INTERNET STATUS
//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener(state => {
//       if (state.isConnected !== null) {
//         setIsConnected(state.isConnected);
//       }
//     });
//     return () => unsubscribe();
//   }, []);

//   // ❤️ SERVER HEALTH CHECK
//  const checkHealth = async () => {
//   if (isConnected === false) return;

//   try {
//     const res = await axios.get(
//       "http://192.168.1.36:8080/api/health",
//       {
//         timeout: 5000,
//         validateStatus: () => true, // axios ko force mat fail hone do
//       }
//     );

//     // ✅ SERVER OK CONDITION
//     if (res.status === 200 && res.data?.status === "UP") {
//       setServerDown(false);
//     } else {
//       setServerDown(true);
//     }

//   } catch (error) {
//     setServerDown(true); // ❌ real network / timeout error
//   } finally {
//     setChecking(false);
//   }
// };


//   // 🔁 CHECK LOOP
//   useEffect(() => {
//     if (isConnected !== null) {
//       checkHealth();
//       const interval = setInterval(checkHealth, 10000);
//       return () => clearInterval(interval);
//     }
//   }, [isConnected]);

//   // ⏳ LOADING
//   if (checking || isConnected === null) {
//     return (
//       <View style={overlayStyle}>
//         <ActivityIndicator size="large" color="red" />
//         <Text style={overlayText}>Checking internet & server...</Text>
//       </View>
//     );
//   }

//   // 📡 NO INTERNET
//   if (isConnected === false) {
//     return (
//       <View style={overlayStyle}>
//         <Text style={overlayTitle}>📡 No Internet Connection</Text>
//         <Text style={overlayText}>Please check your network</Text>
//       </View>
//     );
//   }

//   // 🚧 SERVER DOWN (ONLY WHEN INTERNET IS ON)
//   if (isConnected === true && serverDown === true) {
//     return (
//       <View style={overlayStyle}>
//         <Text style={overlayTitle}>🚧 Backend Server Down</Text>
//         <Text style={overlayText}>Trying to reconnect...</Text>
//         <ActivityIndicator style={{ marginTop: 15 }} />
//       </View>
//     );
//   }

//   // ✅ EVERYTHING OK → APP
//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="PairScreen" component={PairScreen} />
//         <Stack.Screen
//           name="VideoPlayerScreen"
//           component={Advertisementvideo}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// // 🎨 STYLES
// const overlayStyle = {
//   flex: 1,
//   justifyContent: "center",
//   alignItems: "center",
//   backgroundColor: "#000",
// };

// const overlayTitle = {
//   fontSize: 18,
//   color: "#fff",
//   marginBottom: 6,
// };

// const overlayText = {
//   color: "gray",
// };



// import React, { useEffect, useRef, useState } from "react";
// import { View, Text, ActivityIndicator } from "react-native";
// import axios from "axios";
// import NetInfo from "@react-native-community/netinfo";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import base_url from "./config/Apiurl";

// // Screens
//  import Advertisementvideo from './src/components/screens/Advertisementvideo'
// import PairScreen from './src/components/screens/PairScreen'

// import NoInternetScreen from './src/components/NoInternetScreen'
// import ServerDownScreen from './src/components/ServerDownScreen'

// const Stack = createNativeStackNavigator();

// // 👉 HEALTH URL
// const HEALTH_URL = `${base_url}health`;

// export default function App() {
//   const [isConnected, setIsConnected] = useState(null); // null initially
//   const [serverDown, setServerDown] = useState(false);
//   const [checking, setChecking] = useState(true);

//   const firstCheckDone = useRef(false);

//   // 🌐 INTERNET CHECK
//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener(state => {
//       if (state.isConnected !== null) {
//         setIsConnected(state.isConnected);
//       }
//     });
//     return () => unsubscribe();
//   }, []);

//   // ❤️ SERVER HEALTH CHECK
//   const checkHealth = async () => {
//     if (isConnected === false) return;

//     try {
//       const res = await axios.get(HEALTH_URL, {
//         timeout: 5000,
//         validateStatus: () => true,
//       });

//       if (res.status === 200 && res.data?.status === "UP") {
//         setServerDown(false);
//       } else {
//         setServerDown(true);
//       }
//     } catch (err) {
//       setServerDown(true);
//     } finally {
//       if (!firstCheckDone.current) {
//         setChecking(false);
//         firstCheckDone.current = true;
//       }
//     }
//   };

//   // 🔁 REPEAT CHECK
//   useEffect(() => {
//     if (isConnected !== null) {
//       checkHealth();
//       const interval = setInterval(checkHealth, 10000);
//       return () => clearInterval(interval);
//     }
//   }, [isConnected]);

//   return (
//     <View style={{ flex: 1 }}>
    
//     {/* ✅ NAVIGATION ALWAYS ALIVE */}
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="PairScreen" component={PairScreen} />
//         <Stack.Screen
//           name="VideoPlayerScreen"
//           component={Advertisementvideo}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>

//     {/* ⏳ INITIAL CHECK */}
//     {(checking || isConnected === null) && (
//       <View style={overlayStyle}>
//         <ActivityIndicator size="large" color="red" />
//         <Text style={overlayText}>Checking internet & server...</Text>
//       </View>
//     )}

//     📡 NO INTERNET
//     {!checking && isConnected === false && <NoInternetScreen />}

//     {/* 🚧 SERVER DOWN (ANY SCREEN) */}
//     {!checking && isConnected === true && serverDown === true && (
//       <ServerDownScreen />
//     )}

//   </View>
//   );
// }

// // 🎨 STYLES
// const overlayStyle = {
//   position: "absolute",
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   backgroundColor: "rgba(0,0,0,0.85)",
//   justifyContent: "center",
//   alignItems: "center",
//   zIndex: 999,
// };

// const overlayTitle = {
//   fontSize: 18,
//   color: "#fff",
//   marginBottom: 6,
// };

// const overlayText = {
//   color: "gray",
// };



import React, { useEffect, useState, useRef } from "react";
import { View, ActivityIndicator, Text } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

// // Screens
import Advertisementvideo from './src/components/screens/Advertisementvideo'
import PairScreen from './src/components/screens/PairScreen'
import SplashScreen from './src/components/screens/SplashScreen'
import VideoPlayerScreen from "./src/components/VideoPlayerScreen";
import NoInternetScreen from './src/components/NoInternetScreen'
import ServerDownScreen from './src/components/ServerDownScreen'
import base_url from "./config/Apiurl";


const Stack = createStackNavigator();

export default function App() {
  const navigationRef = useRef();
  

  const [checking, setChecking] = useState(true);
  const [isConnected, setIsConnected] = useState(null);
  const [serverDown, setServerDown] = useState(false);

  // 📡 INTERNET CHECK
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      setChecking(false);
    });

    return () => unsubscribe();
  }, []);

  // 🚧 SERVER CHECK (PING API)
  useEffect(() => {
    if (isConnected !== true) return;

    const checkServer = async () => {
      try {
        const res = await fetch(`${base_url}health`);
        setServerDown(!res.ok);
      } catch (err) {
        setServerDown(true);
      }
    };

    checkServer();
    const interval = setInterval(checkServer, 1000);

    return () => clearInterval(interval);
  }, [isConnected]);

  // 🔁 AUTO NAVIGATION
  useEffect(() => {
    if (!navigationRef.current || checking) return;

    // ❌ NO INTERNET
    if (isConnected === false) {
      navigationRef.current.reset({
        index: 0,
        routes: [{ name: "NoInternet" }],
      });
      return;
    }

    // 🚧 SERVER DOWN
    if (isConnected === true && serverDown === true) {
      navigationRef.current.reset({
        index: 0,
        routes: [{ name: "ServerDown" }],
      });
      return;
    }

    // ✅ ALL OK
    if (isConnected === true && serverDown === false) {
      navigationRef.current.reset({
        index: 0,
        routes: [{ name: "splashscreen" }],
      });
    }
  }, [checking, isConnected, serverDown]);

  return (
    <View style={{ flex: 1 }}>
      <NavigationContainer ref={navigationRef}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="splashscreen" component={SplashScreen} />
          <Stack.Screen name="PairScreen" component={PairScreen} />
          <Stack.Screen name="VideoPlayerScreen" component={Advertisementvideo} />
          <Stack.Screen name="NoInternet" component={NoInternetScreen} />
          {/* <Stack.Screen name="VideoPlayerScreen" component={VideoPlayerScreen} /> */}
          <Stack.Screen name="ServerDown" component={ServerDownScreen} />
        </Stack.Navigator>
      </NavigationContainer>

      {/* ⏳ FIRST LOAD */}
      {checking && (
        <View style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#000"
        }}>
          <ActivityIndicator size="large" color="red" />
          <Text style={{ color: "#fff", marginTop: 10 }}>
            Checking internet & server...
          </Text>
        </View>
      )}
    </View>
  );
}

// new code 27
// import React, { useEffect, useState, useRef } from "react";
// import { View, ActivityIndicator, Text } from "react-native";
// import NetInfo from "@react-native-community/netinfo";
// import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";

// import Advertisementvideo from "./src/components/screens/Advertisementvideo";
// import SplashScreen from './src/components/screens/SplashScreen'
// import PairScreen from "./src/components/screens/PairScreen";
// import NoInternetScreen from "./src/components/NoInternetScreen";
// import ServerDownScreen from "./src/components/ServerDownScreen";
// import base_url from "./config/Apiurl";

// const Stack = createStackNavigator();

// export default function App() {
//   const navigationRef = useRef(null);

//   const [bootChecking, setBootChecking] = useState(true);
//   const [isConnected, setIsConnected] = useState(null);
//   const [serverDown, setServerDown] = useState(null);
//   // console.log(serverDown)

//   // 🌐 INTERNET CHECK
//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener(state => {
//       setIsConnected(state.isConnected);
//     });

//     return () => unsubscribe();
//   }, []);

//   // 🚧 SERVER CHECK (ONLY IF INTERNET OK)

//    const checkServer = async () => {
//     console.log("anmol")
//       try {
//         const res = await fetch(`${base_url}health`, { timeout: 3000 });
//         console.log("res",res)
        
//         setServerDown(!res.ok);
//       } catch (e) {
//         setServerDown(true);
//       } finally {
//         setBootChecking(false);
//       }
//     };

//   useEffect(() => {
//     if (isConnected !== true) {
//       setServerDown(null);
//       setBootChecking(false);
//       return;
//     }
//     checkServer();
//   }, [isConnected]);

//   // 🧭 NAVIGATION (AFTER ALL CHECKS)
//   useEffect(() => {
//     if (!navigationRef.current || bootChecking) return;

//     // ❌ NO INTERNET
//     if (isConnected === false) {
//       navigationRef.current.reset({
//         index: 0,
//         routes: [{ name: "NoInternet" }],
//       });
//       return;
//     }

//     // 🚧 SERVER DOWN
//     if (isConnected === true && serverDown === true) {
//       navigationRef.current.reset({
//         index: 0,
//         routes: [{ name: "ServerDown" }],
//       });
//       return;
//     }

//     // ✅ ALL GOOD
//     // if (isConnected === true && serverDown === false) {
//     //   navigationRef.current.reset({
//     //     index: 0,
//     //     routes: [{ name: "splashscreen" }],
//     //   });
//     // }
//   }, [bootChecking, isConnected, serverDown]);


//   return (
//     <View style={{ flex: 1 }}>
//       <NavigationContainer ref={navigationRef}>
//         <Stack.Navigator screenOptions={{ headerShown: false }}>
//           <Stack.Screen name="splashscreen" component={SplashScreen} />
//           <Stack.Screen name="PairScreen" component={PairScreen} />
//           <Stack.Screen name="VideoPlayerScreen" component={Advertisementvideo} />
//           <Stack.Screen name="NoInternet" component={NoInternetScreen} />
//           <Stack.Screen name="ServerDown" component={ServerDownScreen} />
//         </Stack.Navigator>
//       </NavigationContainer>

//       {/* ⏳ BOOT SCREEN (BLOCK EVERYTHING) */}
//       {bootChecking && (
//         <View style={{
//           position: "absolute",
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: "#000",
//           justifyContent: "center",
//           alignItems: "center",
//           zIndex: 999
//         }}>
//           <ActivityIndicator size="large" color="#38bdf8" />
//           <Text style={{ color: "#fff", marginTop: 15, fontSize: 16 }}>
//             Checking Internet & Server...
//           </Text>
//         </View>
//       )}
//     </View>
//   );
// }


// import React, { useEffect, useState } from "react";
// import { View, ActivityIndicator, Text } from "react-native";
// import NetInfo from "@react-native-community/netinfo";
// import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";

// import PairScreen from "./src/components/screens/PairScreen";
// import Advertisementvideo from "./src/components/screens/Advertisementvideo";
// import SplashScreen from './src/components/screens/SplashScreen'
// import NoInternetScreen from "./src/components/NoInternetScreen";
// import ServerDownScreen from "./src/components/ServerDownScreen";
// import base_url from "./config/Apiurl";

// const Stack = createStackNavigator();

// export default function App() {
//   const [booting, setBooting] = useState(true);
//   const [isConnected, setIsConnected] = useState(null);
//   const [serverDown, setServerDown] = useState(null);

//   // 🌐 Internet check
//   useEffect(() => {
//     const unsubscribe = NetInfo.addEventListener(state => {
//       setIsConnected(state.isConnected);
//     });
//     return unsubscribe;
//   }, []);

//   // 🚧 Server check (only once, only if net OK)
//   useEffect(() => {
//     if (isConnected !== true) {
//       setServerDown(null);
//       setBooting(false);
//       return;
//     }

//     const checkServer = async () => {
//       try {
//         const res = await fetch(`${base_url}health`, { timeout: 3000 });
//         setServerDown(!res.ok);
//       } catch (e) {
//         setServerDown(true);
//       } finally {
//         setBooting(false);
//       }
//     };

//     checkServer();
//   }, [isConnected]);

//   // ⏳ BLOCK EVERYTHING
//   if (booting) {
//     return (
//       <View style={{
//         flex: 1,
//         backgroundColor: "#000",
//         justifyContent: "center",
//         alignItems: "center"
//       }}>
//         <ActivityIndicator size="large" color="#38bdf8" />
//         <Text style={{ color: "#fff", marginTop: 15 }}>
//           Checking Internet & Server...
//         </Text>
//       </View>
//     );
//   }

//   // ❌ NO INTERNET
//   if (isConnected === false) {
//     return <NoInternetScreen />;
//   }

//   // 🚧 SERVER DOWN
//   if (serverDown === true) {
//     return <ServerDownScreen />;
//   }

//   // ✅ ONLY NOW LOAD NAVIGATION
//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="splashscreen" component={SplashScreen} />
//         <Stack.Screen name="PairScreen" component={PairScreen} />
//         <Stack.Screen name="VideoPlayerScreen" component={Advertisementvideo} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }


// new code 27







