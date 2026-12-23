// import React,{useEffect,useMemo,useState} from 'react';
// import {View,Text,Image,StyleSheet,StatusBar,BackHandler} from 'react-native';
// import Video from 'react-native-video';
// import {absoluteMediaUrl} from '../services/api';
// import {reportPlayback} from '../services/sync';
// import {colors} from '../theme';

// export default function AdvertisementPlayerScreen({route,navigation}) {
//  const items=route.params?.items||[];
//  const playlist=route.params?.playlist;
//  const screenId=route.params?.screenId;
//  const [index,setIndex]=useState(0);
//  const [videoError,setVideoError]=useState(false);
//  const current=items[index];
//  const url=useMemo(()=>absoluteMediaUrl(current?.file_path),[current]);

//  useEffect(()=>{
//   const sub=BackHandler.addEventListener('hardwareBackPress',()=>true);
//   return ()=>sub.remove();
//  },[]);

//  useEffect(()=>{
//   if(!current)return;
//   setVideoError(false);
//   reportPlayback({screen_id:screenId,media_id:current.media_id,playlist_id:playlist?.id,started_at:new Date().toISOString(),playback_status:'playing'}).catch(()=>{});
//   if(current.media_type==='image'){
//    const duration=Math.max(5,Number(current.duration_seconds||10))*1000;
//    const timer=setTimeout(()=>setIndex(v=>(v+1)%items.length),duration);
//    return ()=>clearTimeout(timer);
//   }
//  },[index,current?.media_id]);

//  if(!current) return <View style={styles.empty}><Text style={styles.emptyText}>No advertisement available</Text></View>;
//  return <View style={styles.root}>
//   <StatusBar hidden/>
//   {current.media_type==='video' ? (
//     <Video source={{uri:url}} style={styles.media} resizeMode="contain" controls={false}
//       paused={false} repeat={false} onEnd={()=>setIndex(v=>(v+1)%items.length)}
//       onError={()=>{setVideoError(true);setIndex(v=>(v+1)%items.length);}} />
//   ) : (
//     <Image source={{uri:url}} style={styles.media} resizeMode="contain"
//       onError={()=>setIndex(v=>(v+1)%items.length)}/>
//   )}
//   {videoError&&<Text style={styles.error}>Unable to play this media</Text>}
//  </View>;
// }
// const styles=StyleSheet.create({
//  root:{flex:1,backgroundColor:'#000',justifyContent:'center',alignItems:'center'},
//  media:{width:'100%',height:'100%'},
//  empty:{flex:1,backgroundColor:'#000',alignItems:'center',justifyContent:'center'},
//  emptyText:{color:'#fff',fontSize:24},
//  error:{position:'absolute',bottom:20,color:'#fff',backgroundColor:'#991B1B',padding:8}
// });




// import React, {
//   useEffect,
//   useMemo,
//   useState,
//   useRef
// } from "react";

// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   StatusBar,
//   BackHandler
// } from "react-native";

// import Video from "react-native-video";

// import { absoluteMediaUrl } from "../services/api";
// import {
//   reportPlayback,
//   syncDeviceMedia
// } from "../services/sync";

// export default function AdvertisementPlayerScreen({
//   route,
//   navigation
// }) {
//   const [items, setItems] = useState(
//     route.params?.items || []
//   );

//   const [playlist, setPlaylist] = useState(
//     route.params?.playlist || null
//   );

//   const [screenId, setScreenId] = useState(
//     route.params?.screenId || null
//   );

//   const [index, setIndex] = useState(0);
//   const [videoError, setVideoError] = useState(false);

//   const indexRef = useRef(0);
//   const syncLock = useRef(false);

//   const current = items[index];

//   const url = useMemo(
//     () => absoluteMediaUrl(current?.file_path),
//     [current?.file_path]
//   );

//   // Prevent Android back button
//   useEffect(() => {
//     const sub = BackHandler.addEventListener(
//       "hardwareBackPress",
//       () => true
//     );

//     return () => sub.remove();
//   }, []);

//   // Keep current index reference
//   useEffect(() => {
//     indexRef.current = index;
//   }, [index]);

//   // Check new playlist every 30 seconds
//   useEffect(() => {
//     const syncLatestPlaylist = async () => {
//       if (syncLock.current) return;

//       syncLock.current = true;

//       try {
//         const data = await syncDeviceMedia();

//         const newItems = Array.isArray(data.items)
//           ? data.items
//           : [];

//         const newPlaylist = data.playlist || null;

//         const oldSignature = JSON.stringify({
//           playlistId: playlist?.id,
//           items: items.map(item => ({
//             id: item.media_id,
//             position: item.position,
//             path: item.file_path,
//             duration: item.duration_seconds
//           }))
//         });

//         const newSignature = JSON.stringify({
//           playlistId: newPlaylist?.id,
//           items: newItems.map(item => ({
//             id: item.media_id,
//             position: item.position,
//             path: item.file_path,
//             duration: item.duration_seconds
//           }))
//         });

//         if (oldSignature !== newSignature) {
//           setItems(newItems);
//           setPlaylist(newPlaylist);
//           setScreenId(data.screen_id || null);
//           setIndex(0);
//           indexRef.current = 0;
//         }
//       } catch (error) {
//         console.log(
//           "Playlist sync error:",
//           error.response?.data || error.message
//         );
//       } finally {
//         syncLock.current = false;
//       }
//     };

//     const interval = setInterval(
//       syncLatestPlaylist,
//       30000
//     );

//     return () => clearInterval(interval);
//   }, [items, playlist]);

//   // Report current media playback
//   useEffect(() => {
//     if (!current) return;

//     setVideoError(false);

//     reportPlayback({
//       screen_id: screenId,
//       media_id: current.media_id,
//       playlist_id: playlist?.id,
//       started_at: new Date().toISOString(),
//       playback_status: "playing"
//     }).catch(error => {
//       console.log("Playback report failed:", error.message);
//     });

//   }, [current?.media_id, playlist?.id]);

//   // Move to next media
//   const nextItem = () => {
//     if (!items.length) return;

//     setIndex(prev => (prev + 1) % items.length);
//   };

//   // Image duration
//   useEffect(() => {
//     if (!current) return;

//     const isImage =
//       current.media_type === "image" ||
//       current.mime_type?.startsWith("image/");

//     if (!isImage) return;

//     const duration = Math.max(
//       5,
//       Number(current.duration_seconds || 10)
//     ) * 1000;

//     const timer = setTimeout(nextItem, duration);

//     return () => clearTimeout(timer);
//   }, [index, current?.media_id, items.length]);

//   if (!current) {
//     return (
//       <View style={styles.empty}>
//         <StatusBar hidden />
//         <Text style={styles.emptyText}>
//           No advertisement assigned
//         </Text>
//       </View>
//     );
//   }

//   const isVideo =
//     current.media_type === "video" ||
//     current.mime_type?.startsWith("video/");

//   return (
//     <View style={styles.root}>
//       <StatusBar hidden />

//       {isVideo ? (
//         <Video
//           key={`${current.media_id}-${index}`}
//           source={{ uri: url }}
//           style={styles.media}
//           resizeMode="contain"
//           controls={false}
//           paused={false}
//           repeat={false}
//           onEnd={nextItem}
//           onError={(error) => {
//             console.log("Video playback error:", error);
//             setVideoError(true);
//             nextItem();
//           }}
//         />
//       ) : (
//         <Image
//           key={`${current.media_id}-${index}`}
//           source={{ uri: url }}
//           style={styles.media}
//           resizeMode="contain"
//           onError={() => nextItem()}
//         />
//       )}

//       {videoError && (
//         <Text style={styles.error}>
//           Unable to play this media
//         </Text>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   root: {
//     flex: 1,
//     backgroundColor: "#000",
//     justifyContent: "center",
//     alignItems: "center"
//   },
//   media: {
//     width: "100%",
//     height: "100%"
//   },
//   empty: {
//     flex: 1,
//     backgroundColor: "#000",
//     alignItems: "center",
//     justifyContent: "center"
//   },
//   emptyText: {
//     color: "#fff",
//     fontSize: 24
//   },
//   error: {
//     position: "absolute",
//     bottom: 20,
//     color: "#fff",
//     backgroundColor: "#991B1B",
//     padding: 8
//   }
// });

// new code 22-12-2026

// import React, {
//   useEffect,
//   useMemo,
//   useState,
//   useRef,
//   useCallback
// } from "react";

// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   StatusBar,
//   BackHandler
// } from "react-native";

// import Video from "react-native-video";

// import { absoluteMediaUrl } from "../services/api";

// import {
//   reportPlayback,
//   syncDeviceMedia
// } from "../services/sync";

// export default function AdvertisementPlayerScreen({
//   route,
//   navigation
// }) {
//   const [items, setItems] = useState(
//     route.params?.items || []
//   );

//   const [playlist, setPlaylist] = useState(
//     route.params?.playlist || null
//   );

//   const [screenId, setScreenId] = useState(
//     route.params?.screenId || null
//   );

//   const [index, setIndex] = useState(0);
//   const [mediaError, setMediaError] = useState(false);

//   const indexRef = useRef(0);
//   const itemsRef = useRef(items);
//   const playlistRef = useRef(playlist);
//   const screenIdRef = useRef(screenId);

//   const syncLock = useRef(false);
//   const advancingRef = useRef(false);

//   const current = items[index];

//   const url = useMemo(() => {
//     return absoluteMediaUrl(current?.file_path);
//   }, [current?.file_path]);

//   // Keep refs updated
//   useEffect(() => {
//     itemsRef.current = items;
//   }, [items]);

//   useEffect(() => {
//     playlistRef.current = playlist;
//   }, [playlist]);

//   useEffect(() => {
//     screenIdRef.current = screenId;
//   }, [screenId]);

//   useEffect(() => {
//     indexRef.current = index;
//   }, [index]);

//   // Prevent Android back button
//   useEffect(() => {
//     const sub = BackHandler.addEventListener(
//       "hardwareBackPress",
//       () => true
//     );

//     return () => sub.remove();
//   }, []);

//   // Move to next media
//   const nextItem = useCallback(() => {
//     const currentItems = itemsRef.current;

//     if (!currentItems.length) return;

//     // Prevent multiple simultaneous next calls
//     if (advancingRef.current) return;

//     advancingRef.current = true;

//     const currentIndex = indexRef.current;
//     const completedItem = currentItems[currentIndex];

//     if (completedItem) {
//       reportPlayback({
//         screen_id: screenIdRef.current,
//         media_id: completedItem.media_id,
//         playlist_id: playlistRef.current?.id,
//         ended_at: new Date().toISOString(),
//         playback_status: "completed"
//       }).catch(error => {
//         console.log(
//           "Playback end report failed:",
//           error.message
//         );
//       });
//     }

//     // Single item: play the same item again
//     const nextIndex =
//       currentItems.length === 1
//         ? 0
//         : (currentIndex + 1) % currentItems.length;

//     indexRef.current = nextIndex;

//     setIndex(nextIndex);
//     setMediaError(false);

//     // Release lock after state update
//     setTimeout(() => {
//       advancingRef.current = false;
//     }, 500);

//   }, []);

//   // Report playback start
//   useEffect(() => {
//     if (!current) return;

//     setMediaError(false);

//     reportPlayback({
//       screen_id: screenId,
//       media_id: current.media_id,
//       playlist_id: playlist?.id,
//       started_at: new Date().toISOString(),
//       playback_status: "playing"
//     }).catch(error => {
//       console.log(
//         "Playback start report failed:",
//         error.message
//       );
//     });

//   }, [current?.media_id, index, playlist?.id, screenId]);

//   // Image playback timer
//   useEffect(() => {
//     if (!current) return;

//     const isImage =
//       current.media_type === "image" ||
//       current.mime_type?.startsWith("image/");

//     if (!isImage) return;

//     const duration = Math.max(
//       5,
//       Number(current.duration_seconds || 10)
//     ) * 1000;

//     const timer = setTimeout(() => {
//       nextItem();
//     }, duration);

//     return () => clearTimeout(timer);

//   }, [index, current?.media_id, items.length, nextItem]);

//   // Sync latest playlist every 30 seconds
//   useEffect(() => {
//     const syncLatestPlaylist = async () => {
//       if (syncLock.current) return;

//       syncLock.current = true;

//       try {
//         const data = await syncDeviceMedia();

//         const newItems = Array.isArray(data.items)
//           ? data.items
//           : [];

//         const newPlaylist = data.playlist || null;

//         const oldSignature = JSON.stringify({
//           playlistId: playlistRef.current?.id,
//           items: itemsRef.current.map(item => ({
//             id: item.media_id,
//             path: item.file_path,
//             duration: item.duration_seconds,
//             position: item.position
//           }))
//         });

//         const newSignature = JSON.stringify({
//           playlistId: newPlaylist?.id,
//           items: newItems.map(item => ({
//             id: item.media_id,
//             path: item.file_path,
//             duration: item.duration_seconds,
//             position: item.position
//           }))
//         });

//         if (oldSignature !== newSignature) {
//           itemsRef.current = newItems;
//           playlistRef.current = newPlaylist;

//           setItems(newItems);
//           setPlaylist(newPlaylist);

//           const newScreenId = data.screen_id || null;

//           screenIdRef.current = newScreenId;
//           setScreenId(newScreenId);

//           indexRef.current = 0;
//           setIndex(0);

//           setMediaError(false);
//         }

//       } catch (error) {
//         console.log(
//           "Playlist sync error:",
//           error.response?.data || error.message
//         );
//       } finally {
//         syncLock.current = false;
//       }
//     };

//     const interval = setInterval(
//       syncLatestPlaylist,
//       30000
//     );

//     return () => clearInterval(interval);

//   }, []);

//   // Empty playlist
//   if (!current) {
//     return (
//       <View style={styles.empty}>
//         <StatusBar hidden />

//         <Text style={styles.emptyText}>
//           No advertisement assigned
//         </Text>
//       </View>
//     );
//   }

//   const isVideo =
//     current.media_type === "video" ||
//     current.mime_type?.startsWith("video/");

//   const isImage =
//     current.media_type === "image" ||
//     current.mime_type?.startsWith("image/");

//   return (
//     <View style={styles.root}>
//       <StatusBar hidden />

//       {isVideo ? (
//         <Video
//           key={`${current.media_id}-${index}`}
//           source={{ uri: url }}
//           style={styles.media}
//           resizeMode="contain"
//           controls={false}
//           paused={false}
//           repeat={true}
//           playInBackground={false}
//           playWhenInactive={false}
//           onError={(error) => {
//             console.log("Video playback error:", error);

//             setMediaError(true);
//             nextItem();
//           }}
//         />
//       ) : isImage ? (
//         <Image
//           key={`${current.media_id}-${index}`}
//           source={{ uri: url }}
//           style={styles.media}
//           resizeMode="contain"
//           onError={() => {
//             console.log("Image loading error:", url);

//             setMediaError(true);
//             nextItem();
//           }}
//         />
//       ) : (
//         <View style={styles.empty}>
//           <Text style={styles.emptyText}>
//             Unsupported media format
//           </Text>
//         </View>
//       )}

//       {mediaError && (
//         <Text style={styles.error}>
//           Unable to play this media
//         </Text>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   root: {
//     flex: 1,
//     backgroundColor: "#000",
//     justifyContent: "center",
//     alignItems: "center"
//   },

//   media: {
//     width: "100%",
//     height: "100%"
//   },

//   empty: {
//     flex: 1,
//     width: "100%",
//     backgroundColor: "#000",
//     alignItems: "center",
//     justifyContent: "center"
//   },

//   emptyText: {
//     color: "#fff",
//     fontSize: 24
//   },

//   error: {
//     position: "absolute",
//     bottom: 20,
//     color: "#fff",
//     backgroundColor: "#991B1B",
//     padding: 8
//   }
// });



import React, {
  useEffect,
  useMemo,
  useState,
  useRef,
  useCallback
} from "react";

import {
  View,
  Text,
  Image,
  StyleSheet,
  StatusBar,
  BackHandler
} from "react-native";

import Video from "react-native-video";

import { absoluteMediaUrl } from "../services/api";

import {
  reportPlayback,
  syncDeviceMedia
} from "../services/sync";

export default function AdvertisementPlayerScreen({
  route,
  navigation
}) {
  const [items, setItems] = useState(
    route.params?.items || []
  );

  const [playlist, setPlaylist] = useState(
    route.params?.playlist || null
  );

  const [screenId, setScreenId] = useState(
    route.params?.screenId || null
  );

  const [index, setIndex] = useState(0);
  const [playCount, setPlayCount] = useState(0);
  const [mediaError, setMediaError] = useState(false);

  const indexRef = useRef(0);
  const itemsRef = useRef(route.params?.items || []);

  const playlistRef = useRef(route.params?.playlist || null);
  const screenIdRef = useRef(route.params?.screenId || null);

  const syncLock = useRef(false);
  const advancingRef = useRef(false);

  const current = items[index];

  const url = useMemo(() => {
    return absoluteMediaUrl(current?.file_path);
  }, [current?.file_path]);

  // Keep refs updated
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    playlistRef.current = playlist;
  }, [playlist]);

  useEffect(() => {
    screenIdRef.current = screenId;
  }, [screenId]);

  // Prevent Android back button
  useEffect(() => {
    const sub = BackHandler.addEventListener(
      "hardwareBackPress",
      () => true
    );

    return () => sub.remove();
  }, []);

  // Move to next media / repeat same media
  const nextItem = useCallback(() => {
    const currentItems = itemsRef.current;

    if (!currentItems.length) return;

    // Prevent duplicate onEnd/onError calls
    if (advancingRef.current) return;

    advancingRef.current = true;

    const currentIndex = indexRef.current;
    const completedItem = currentItems[currentIndex];

    // Report completed playback
    if (completedItem) {
      reportPlayback({
        screen_id: screenIdRef.current,
        media_id: completedItem.media_id,
        playlist_id: playlistRef.current?.id,
        ended_at: new Date().toISOString(),
        playback_status: "completed"
      }).catch(error => {
        console.log(
          "Playback end report failed:",
          error.message
        );
      });
    }

    // One item: repeat the same item
    // Multiple items: move to next item
    const nextIndex =
      (currentIndex + 1) % currentItems.length;

    indexRef.current = nextIndex;

    setIndex(nextIndex);

    // Force remount even when there is only one item
    setPlayCount(prev => prev + 1);

    setMediaError(false);

  }, []);

  // Release advancing lock after next playback is rendered
  useEffect(() => {
    advancingRef.current = false;
  }, [index, playCount]);

  // Report playback start
  useEffect(() => {
    if (!current) return;

    setMediaError(false);

    reportPlayback({
      screen_id: screenId,
      media_id: current.media_id,
      playlist_id: playlist?.id,
      started_at: new Date().toISOString(),
      playback_status: "playing"
    }).catch(error => {
      console.log(
        "Playback start report failed:",
        error.message
      );
    });

  }, [
    current?.media_id,
    index,
    playCount,
    playlist?.id,
    screenId
  ]);

  // Image playback: automatically move after duration
  useEffect(() => {
    if (!current) return;

    const isImage =
      current.media_type === "image" ||
      current.mime_type?.startsWith("image/");

    if (!isImage) return;

    const duration = Math.max(
      5,
      Number(current.duration_seconds || 10)
    ) * 1000;

    const timer = setInterval(() => {
      nextItem();
    }, duration);

    return () => clearInterval(timer);

  }, [
    index,
    playCount,
    current?.media_id,
    current?.duration_seconds,
    items.length,
    nextItem
  ]);

  // Sync latest playlist every 30 seconds
  useEffect(() => {
    const syncLatestPlaylist = async () => {
      if (syncLock.current) return;

      syncLock.current = true;

      try {
        const data = await syncDeviceMedia();

        const newItems = Array.isArray(data.items)
          ? data.items
          : [];

        const newPlaylist = data.playlist || null;

        const oldSignature = JSON.stringify({
          playlistId: playlistRef.current?.id,
          items: itemsRef.current.map(item => ({
            id: item.media_id,
            path: item.file_path,
            duration: item.duration_seconds,
            position: item.position
          }))
        });

        const newSignature = JSON.stringify({
          playlistId: newPlaylist?.id,
          items: newItems.map(item => ({
            id: item.media_id,
            path: item.file_path,
            duration: item.duration_seconds,
            position: item.position
          }))
        });

        if (oldSignature !== newSignature) {
          itemsRef.current = newItems;
          playlistRef.current = newPlaylist;

          setItems(newItems);
          setPlaylist(newPlaylist);

          const newScreenId = data.screen_id || null;

          screenIdRef.current = newScreenId;
          setScreenId(newScreenId);

          indexRef.current = 0;

          setIndex(0);
          setPlayCount(prev => prev + 1);

          advancingRef.current = false;
          setMediaError(false);
        }

      } catch (error) {
        console.log(
          "Playlist sync error:",
          error.response?.data || error.message
        );
      } finally {
        syncLock.current = false;
      }
    };

    const interval = setInterval(
      syncLatestPlaylist,
      30000
    );

    return () => clearInterval(interval);

  }, []);

  // Empty playlist
  if (!current) {
    return (
      <View style={styles.empty}>
        <StatusBar hidden />

        <Text style={styles.emptyText}>
          No advertisement assigned
        </Text>
      </View>
    );
  }

  const isVideo =
    current.media_type === "video" ||
    current.mime_type?.startsWith("video/");

  const isImage =
    current.media_type === "image" ||
    current.mime_type?.startsWith("image/");

  return (
    <View style={styles.root}>
      <StatusBar hidden />

      {isVideo ? (
        <Video
          key={`${current.media_id}-${index}-${playCount}`}
          source={{ uri: url }}
          style={styles.media}
          resizeMode="contain"
          controls={false}
          paused={false}
          repeat={false}
          playInBackground={false}
          playWhenInactive={false}

          // Video complete: next item or repeat same item
          onEnd={nextItem}

          onError={(error) => {
            console.log(
              "Video playback error:",
              error
            );

            setMediaError(true);
            nextItem();
          }}
        />
      ) : isImage ? (
        <Image
          key={`${current.media_id}-${index}-${playCount}`}
          source={{ uri: url }}
          style={styles.media}
          resizeMode="contain"

          onError={() => {
            console.log(
              "Image loading error:",
              url
            );

            setMediaError(true);
            nextItem();
          }}
        />
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            Unsupported media format
          </Text>
        </View>
      )}

      {mediaError && (
        <Text style={styles.error}>
          Unable to play this media
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center"
  },

  media: {
    width: "100%",
    height: "100%"
  },

  empty: {
    flex: 1,
    width: "100%",
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center"
  },

  emptyText: {
    color: "#fff",
    fontSize: 24
  },

  error: {
    position: "absolute",
    bottom: 20,
    color: "#fff",
    backgroundColor: "#991B1B",
    padding: 8
  }
});


// new code 22-12-2026



// import React, {
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from 'react';

// import {
//   View,
//   Text,
//   Image,
//   StyleSheet,
//   StatusBar,
//   BackHandler,
// } from 'react-native';

// import Video from 'react-native-video';

// import {absoluteMediaUrl} from '../services/api';
// import {
//   reportPlayback,
//   syncDeviceMedia,
// } from '../services/sync';

// export default function AdvertisementPlayerScreen({
//   route,
//   navigation,
// }) {
//   const [items, setItems] = useState(
//     route.params?.items || []
//   );

//   const [playlist, setPlaylist] = useState(
//     route.params?.playlist || null
//   );

//   const [screenId, setScreenId] = useState(
//     route.params?.screenId || null
//   );

//   const [index, setIndex] = useState(0);
//   const [videoError, setVideoError] = useState(false);
//   const [syncError, setSyncError] = useState(false);

//   const current = items[index];

//   const url = useMemo(
//     () => absoluteMediaUrl(current?.file_path),
//     [current?.file_path]
//   );

//   const currentRef = useRef(null);
//   const itemsRef = useRef(items);
//   const syncingRef = useRef(false);

//   // Keep latest items available to callbacks
//   useEffect(() => {
//     itemsRef.current = items;
//   }, [items]);

//   // Disable Android back button
//   useEffect(() => {
//     const sub = BackHandler.addEventListener(
//       'hardwareBackPress',
//       () => true
//     );

//     return () => sub.remove();
//   }, []);

//   // Next media
//   const nextItem = () => {
//     setIndex(prev => {
//       const total = itemsRef.current.length;

//       if (!total) return 0;

//       return (prev + 1) % total;
//     });
//   };

//   // Check updated playlist from backend every 30 seconds
//   useEffect(() => {
//     const refreshPlaylist = async () => {
//       if (syncingRef.current) return;

//       syncingRef.current = true;

//       try {
//         const data = await syncDeviceMedia();
//         const newItems = data.items || [];

//         setSyncError(false);

//         if (!newItems.length) {
//           navigation.replace('NoAdvertisement');
//           return;
//         }

//         const oldItems = itemsRef.current;

//         const oldSignature = JSON.stringify(
//           oldItems.map(item => ({
//             id: item.media_id,
//             path: item.file_path,
//             position: item.position,
//           }))
//         );

//         const newSignature = JSON.stringify(
//           newItems.map(item => ({
//             id: item.media_id,
//             path: item.file_path,
//             position: item.position,
//           }))
//         );

//         if (oldSignature !== newSignature) {
//           setItems(newItems);
//           setIndex(0);
//           setVideoError(false);
//         }

//         setPlaylist(data.playlist || null);
//         setScreenId(data.screen_id || null);
//       } catch (error) {
//         console.log(
//           'Playlist refresh failed:',
//           error.message
//         );

//         setSyncError(true);
//       } finally {
//         syncingRef.current = false;
//       }
//     };

//     const interval = setInterval(
//       refreshPlaylist,
//       30000
//     );

//     return () => clearInterval(interval);
//   }, [navigation]);

//   // Playback log and image timer
//   useEffect(() => {
//     if (!current || !items.length) return;

//     setVideoError(false);

//     const startedAt = new Date().toISOString();

//     reportPlayback({
//       screen_id: screenId,
//       media_id: current.media_id,
//       playlist_id: playlist?.id,
//       started_at: startedAt,
//       playback_status: 'playing',
//     }).catch(error => {
//       console.log(
//         'Playback report failed:',
//         error.message
//       );
//     });

//     const isImage =
//       current.media_type === 'image' ||
//       current.mime_type?.startsWith('image/');

//     if (isImage) {
//       const duration =
//         Math.max(
//           5,
//           Number(current.duration_seconds || 10)
//         ) * 1000;

//       const timer = setTimeout(nextItem, duration);

//       return () => clearTimeout(timer);
//     }
//   }, [
//     index,
//     current?.media_id,
//     items.length,
//     playlist?.id,
//     screenId,
//   ]);

//   if (!current) {
//     return (
//       <View style={styles.empty}>
//         <Text style={styles.emptyText}>
//           No advertisement available
//         </Text>
//       </View>
//     );
//   }

//   const isVideo =
//     current.media_type === 'video' ||
//     current.mime_type?.startsWith('video/');

//   return (
//     <View style={styles.root}>
//       <StatusBar hidden />

//       {isVideo ? (
//         <Video
//           key={`${current.media_id}-${index}`}
//           source={{uri: url}}
//           style={styles.media}
//           resizeMode="contain"
//           controls={false}
//           paused={false}
//           repeat={false}
//           onEnd={nextItem}
//           onError={error => {
//             console.log('Video playback error:', error);
//             setVideoError(true);
//             nextItem();
//           }}
//         />
//       ) : (
//         <Image
//           key={`${current.media_id}-${index}`}
//           source={{uri: url}}
//           style={styles.media}
//           resizeMode="contain"
//           onError={() => nextItem()}
//         />
//       )}

//       {videoError && (
//         <Text style={styles.error}>
//           Unable to play this media
//         </Text>
//       )}

//       {syncError && (
//         <Text style={styles.syncWarning}>
//           Server connection lost. Playing saved playlist.
//         </Text>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   root: {
//     flex: 1,
//     backgroundColor: '#000',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   media: {
//     width: '100%',
//     height: '100%',
//   },
//   empty: {
//     flex: 1,
//     backgroundColor: '#000',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   emptyText: {
//     color: '#fff',
//     fontSize: 24,
//   },
//   error: {
//     position: 'absolute',
//     bottom: 20,
//     color: '#fff',
//     backgroundColor: '#991B1B',
//     padding: 8,
//   },
//   syncWarning: {
//     position: 'absolute',
//     top: 15,
//     color: '#fff',
//     backgroundColor: '#92400E',
//     padding: 8,
//   },
// });
