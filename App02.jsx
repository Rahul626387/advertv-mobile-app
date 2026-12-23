// // import { StyleSheet, Text, View } from 'react-native'
// // import React,{useState,useEffect} from 'react'
// // import { WebView } from "react-native-webview";
// // const App = () => {
// //   return (
// //    <View style={styles.container}>
// //       <WebView
// //         source={{ uri: "http://192.168.1.36:5173/websites" }} 
// //         style={styles.web}
// //         javaScriptEnabled={true}
// //         domStorageEnabled={true}
// //         scalesPageToFit={true}
// //         allowsInlineMediaPlayback={true}
// //       />
// //     </View>
// //   )
// // }

// // export default App


// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: "#000" },
// //   web: { flex: 1 }
// // });

// // new code 

// import { Alert, StyleSheet, Text, View } from 'react-native';
// import React, { useEffect } from 'react';
// import { WebView } from "react-native-webview";
// import DeviceInfo from 'react-native-device-info';
// import VideoViewScreen from './src/components/screens/VideoViewScreen'

// const App = () => {



//   // const sendDeviceInfo = async () => {
//   //   const info = {
//   //     deviceId: await DeviceInfo.getUniqueId(),
//   //     brand: DeviceInfo.getBrand(),
//   //     model: DeviceInfo.getModel(),
//   //     systemName: DeviceInfo.getSystemName(),
//   //     systemVersion: DeviceInfo.getSystemVersion(),
//   //     appVersion: DeviceInfo.getVersion(),
//   //   };

//   //   console.log("Sending device info:", info);
// //    Alert.alert(JSON.stringify(info))

//     // await fetch("http://192.168.1.36:4000/device/register", {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify(info)
//     // });
//   // };

//   //   useEffect(() => {
//   //   sendDeviceInfo();
//   // }, []);

//   return (
//     <View style={styles.container}>
//       <WebView
//         source={{ uri: "http://192.168.1.36:5173/websites" }}
//         style={styles.web}
//         // javaScriptEnabled={true}
//         // domStorageEnabled={true}
//         // scalesPageToFit={true}
//         // allowsInlineMediaPlayback={true}
//       />
//     </View>
//     // <VideoViewScreen/>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#000" },
//   web: { flex: 1 }
// });


// import React, { useEffect, useState } from 'react';
// import { Text, View } from 'react-native';

// export default function App() {
//   const [username, setUsername] = useState("");

//   useEffect(() => {
//     const socket = new WebSocket("ws://192.168.1.36:8080");
//     console.log(socket.onmessage)

//     socket.onmessage = (msg) => {
//       const data = JSON.parse(msg.data);
//       console.log(data)

//       if (data.type === "USERNAME_UPDATE") {
//         setUsername(data.username);
//       }
//     };
//   }, []);

//   return (
//     <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>

//       <Text style={{fontSize:25}}>User name{username}</Text>
//     </View>
//   );
// }



// import React, { useEffect, useState } from 'react';
// import { Text, View } from 'react-native';

// export default function App() {
//   const [username, setUsername] = useState("");

//   useEffect(() => {
//     const socket = new WebSocket("ws://192.168.1.36:8080");

//     socket.onopen = () => {
//       console.log("WS connected");
//     };

//     socket.onerror = (err) => {
//       console.log("WS Error:", err);
//     };

//     socket.onmessage = (event) => {
//       let payload = event.data;

//       console.log("RAW MSG:", payload);

//       // Ensure payload is JSON
//       try {
//         const data = JSON.parse(payload);

//         if (data.type === "USERNAME_UPDATE") {
//           setUsername(data.username);
//         }
//       } catch (e) {
//         console.log("JSON Error:", e);
//       }
//     };

//     return () => socket.close();
//   }, []);

//   return (
//     <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
//       <Text style={{fontSize:25}}>User name: {username}</Text>
//     </View>
//   );
// }
  

// new code 


import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function App() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const socket = new WebSocket("ws://192.168.1.36:8080"); 
    // ⚠️ If Android emulator → use ws://10.0.2.2:8080

    socket.onopen = () => {
      console.log("WS Connected");
    };

    socket.onerror = (err) => {
      console.log("WS Error:", err);
    };

    socket.onmessage = (event) => {
      const payload = event.data;
      console.log("RAW MSG:", payload);

      // Handle only valid JSON
      try {
        const data = JSON.parse(payload);

        if (data.type === "USERNAME_UPDATE") {
          console.log("Updating username:", data.username);
          setUsername(data.username);
        }

      } catch (e) {
        console.log("JSON Parse Error:", e.message);
      }
    };

    return () => socket.close();
  }, []);

  return (
    <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
      <Text style={{fontSize:25}}>Username: {username}</Text>
    </View>
  );
}


// import React, { useEffect, useState } from "react";
// import { Text, View } from "react-native";

// export default function App() {
//   const [username, setUsername] = useState("");
//   let socket;

//   useEffect(() => {
//     socket = new WebSocket("ws://192.168.1.36:8080");

//     socket.onmessage = (event) => {
//       try {
//         let text = event.data.toString();
//         console.log("RAW:", text);

//         const data = JSON.parse(text);

//         if (data.type === "USERNAME_UPDATE") {
//           setUsername(data.username);
//         }

//         if (data.type === "RESET_STATE") {
//           setUsername("");
//         }

//       } catch (err) {
//         console.log("Parse Error:", err);
//       }
//     };

//     return () => socket.close();
//   }, []);

//   return (
//     <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
//       <Text style={{fontSize:25}}>User: {username}</Text>
//     </View>
//   );
// }
