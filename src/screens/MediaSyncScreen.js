// import React,{useEffect,useState} from 'react';
// import {View,Text,StyleSheet,ActivityIndicator} from 'react-native';
// import ScreenShell from '../components/ScreenShell';
// import ActionButton from '../components/ActionButton';
// import {colors} from '../theme';
// import {syncDeviceMedia} from '../services/sync';
// import {sendHeartbeat} from '../services/device';

// export default function MediaSyncScreen({navigation}) {
//  const [loading,setLoading]=useState(true);
//  const [status,setStatus]=useState('Connecting to server...');
//  const [count,setCount]=useState(0);
//  const [error,setError]=useState('');

//  const sync=async()=>{
//   setLoading(true);setError('');
//   try{
//    await sendHeartbeat();
//    const data=await syncDeviceMedia();
//    const items=data.items||[];
//    setCount(items.length);
//    setStatus(items.length ? `${items.length} media item(s) ready` : 'No playlist is assigned to this screen yet');
//    navigation.replace(items.length?'AdvertisementPlayer':'NoAdvertisement',{items,playlist:data.playlist,screenId:data.screen_id});
//   }catch(e){setError(e.response?.data?.message||e.message||'Sync failed');setStatus('Unable to sync media');}
//   finally{setLoading(false);}
//  };
//  useEffect(()=>{sync();},[]);
//  return <ScreenShell title="Preparing your screen" subtitle="Checking assigned advertisements and media">
//   <View style={styles.card}>
//    <ActivityIndicator size="large" color={colors.red}/>
//    <Text style={styles.heading}>{status}</Text>
//    <Text style={styles.body}>Please keep your TV connected while AdverTV checks for the latest playlist.</Text>
//    {!!error&&<Text style={styles.error}>{error}</Text>}
//    <ActionButton title="Sync again" onPress={sync} disabled={loading}/>
//   </View>
//  </ScreenShell>;
// }
// const styles=StyleSheet.create({
//  card:{backgroundColor:colors.panel,borderWidth:1,borderColor:colors.border,borderRadius:18,padding:34,maxWidth:650,width:'100%',alignSelf:'center',alignItems:'center'},
//  heading:{color:colors.text,fontSize:22,fontWeight:'800',marginTop:22,textAlign:'center'},
//  body:{color:colors.muted,fontSize:15,lineHeight:24,textAlign:'center',marginVertical:12},
//  error:{color:'#FCA5A5',marginBottom:12}
// });




import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import ScreenShell from '../components/ScreenShell';
import ActionButton from '../components/ActionButton';
import {colors} from '../theme';
import {syncDeviceMedia} from '../services/sync';
import {sendHeartbeat} from '../services/device';

export default function MediaSyncScreen({navigation}) {
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('Connecting to server...');
  const [error, setError] = useState('');

  const sync = async () => {
    if (loading) return;

    setLoading(true);
    setError('');

    try {
      setStatus('Checking device connection...');

      await sendHeartbeat();

      setStatus('Fetching assigned playlist...');

      const data = await syncDeviceMedia();
      const items = data.items || [];

      if (items.length > 0) {
        setStatus(`${items.length} media item(s) ready`);

        navigation.replace('AdvertisementPlayer', {
          items,
          playlist: data.playlist,
          screenId: data.screen_id,
        });
      } else {
        navigation.replace('NoAdvertisement');
      }
    } catch (e) {
      const message =
        e.response?.data?.message ||
        e.message ||
        'Sync failed';

      setError(message);
      setStatus('Unable to sync media');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const initialSync = async () => {
      try {
        setLoading(true);
        setError('');

        await sendHeartbeat();

        const data = await syncDeviceMedia();

        if (!mounted) return;

        const items = data.items || [];

        if (items.length > 0) {
          navigation.replace('AdvertisementPlayer', {
            items,
            playlist: data.playlist,
            screenId: data.screen_id,
          });
        } else {
          navigation.replace('NoAdvertisement');
        }
      } catch (e) {
        if (!mounted) return;

        setError(
          e.response?.data?.message ||
          e.message ||
          'Sync failed'
        );

        setStatus('Unable to sync media');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    initialSync();

    return () => {
      mounted = false;
    };
  }, [navigation]);

  return (
    <ScreenShell
      title="Preparing your screen"
      subtitle="Checking assigned advertisements and media"
    >
      <View style={styles.card}>
        {loading && (
          <ActivityIndicator
            size="large"
            color={colors.red}
          />
        )}

        <Text style={styles.heading}>{status}</Text>

        <Text style={styles.body}>
          Please keep your TV connected while AdverTV
          checks for the latest playlist.
        </Text>

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <ActionButton
          title="Sync again"
          onPress={sync}
          disabled={loading}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 34,
    maxWidth: 650,
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
  },
  heading: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 22,
    textAlign: 'center',
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    marginVertical: 12,
  },
  error: {
    color: '#FCA5A5',
    marginBottom: 12,
  },
});
