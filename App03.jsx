// // import React, { useEffect, useRef, useState } from "react";
// // import { View, StyleSheet } from "react-native";
// // import Video from "react-native-video";

// // export default function App() {
// // // export default function TVVideoPlayer() {
// //   const [videoUrl, setVideoUrl] = useState(null);

// //   useEffect(() => {
// //     const ws = new WebSocket("ws://192.168.1.36:8080");

// //     ws.onmessage = (e) => {
// //       const data = JSON.parse(e.data);

// //       if (data.type === "VIDEO_UPDATE") {
// //         console.log("Received video:", data.url);
// //         setVideoUrl(data.url);
// //       }
// //     };

// //     return () => ws.close();
// //   }, []);

// //   return (
// //     <View style={styles.container}>
// //       {videoUrl && (
// //         <Video
// //           source={{ uri: videoUrl }}
// //           style={styles.video}
// //           resizeMode="contain"
// //           controls={true}
// //           repeat={false}
// //           paused={false}
// //         />
// //       )}
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: "black" },
// //   video: { width: "100%", height: "100%" }
// // });


// import React, { useEffect, useState } from "react";
// import { View, StyleSheet } from "react-native";
// import Video from "react-native-video";

// export default function App() {
//   const [videoUrl, setVideoUrl] = useState(null);

//   useEffect(() => {
//     const ws = new WebSocket("ws://192.168.1.36:8080");

//     ws.onmessage = (e) => {
//       const data = JSON.parse(e.data);

//       if (data.type === "VIDEO_UPDATE") {
//         console.log("Received video:", data.url);
//         setVideoUrl(data.url);
//       }
//     };

//     ws.onerror = (e) => console.log("WS Error", e.message);
//     ws.onclose = () => console.log("WS Closed");

//     return () => ws.close();
//   }, []);

//   return (
//     <View style={styles.container}>
//       {videoUrl && (
//         <Video
//           source={{ uri: videoUrl }}
//           style={styles.video}
//           resizeMode="contain"
//           controls
//           paused={false}
//           repeat
//           playInBackground={false}
//           playWhenInactive={false}
//           ignoreSilentSwitch="ignore"
//           onError={(e) => console.log("Video Error:", e)}
//         />
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "black" },
//   video: { width: "100%", height: "100%" },
// });




import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import Video from "react-native-video";
import { io } from "socket.io-client";


export default function App() {
  const [videoUrl, setVideoUrl] = useState(null);

  // useEffect(() => {
  //   const ws = new WebSocket("ws://192.168.1.36:8080");

  //   ws.onopen = () => console.log("WS Connected ✅");

  //   ws.onmessage = (e) => {
  //     console.log("WS Message Received:", e.data);
  //     try {
  //       const data = JSON.parse(e.data);
  //       if (data.type === "VIDEO_UPDATE") {
  //         console.log("Received video:", data.url);
  //         setVideoUrl(data.url);
  //       }
  //     } catch (err) {
  //       console.log("JSON parse error:", err);
  //     }
  //   };

  //   ws.onerror = (e) => console.log("WS Error", e.message);
  //   ws.onclose = () => console.log("WS Closed");

  //   return () => ws.close();
  // }, []);


   useEffect(() => {
    // Connect to Socket.IO server
    const socket = io("http://192.168.1.36:8080");

    socket.on("connect", () => {
      console.log("Socket.IO Connected ✅", socket.id);
    });

    // Listen for server messages
    socket.on("message", (data) => {
      console.log("Socket.IO Message Received:", data);

      try {
        // If the server sends JSON, parse it
        if (data.type === "VIDEO_UPDATE") {
          console.log("Received video:", data.url);
          setVideoUrl(data.url);
        }
      } catch (err) {
        console.log("JSON parse error:", err);
      }
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket.IO Disconnected:", reason);
    });

    socket.on("connect_error", (err) => {
      console.log("Socket.IO Connection Error:", err);
    });

    // Cleanup on unmount
    return () => {
      socket.disconnect();
    };
  }, []);
  return (
    <View style={styles.container}>
      {videoUrl && (
        <Video
          source={{ uri: videoUrl }}
          style={styles.video}
        //   controls
          resizeMode="contain"
          paused={false}
          repeat
          playInBackground={false}
          playWhenInactive={false}
          ignoreSilentSwitch="ignore"
          onError={(e) => console.log("Video Error:", e)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  video: { width: "100%", height: "100%" },
});
