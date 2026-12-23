import React, {useEffect,useState} from 'react';
import {View,Text,StyleSheet,ActivityIndicator} from 'react-native';
import ScreenShell from '../components/ScreenShell';
import ActionButton from '../components/ActionButton';
import {colors} from '../theme';
import {getPairCode,checkPairStatus,getDeviceUuid} from '../services/device';
import {connectDeviceSocket,disconnectDeviceSocket} from '../services/socket';

export default function DeviceConnectionScreen({navigation}) {
 const [code,setCode]=useState('');
 const [message,setMessage]=useState('Waiting for admin approval');
 const [connected,setConnected]=useState(false);
 const [error,setError]=useState('');

 useEffect(()=>{
  let mounted=true; let timer;
  const start=async()=>{
   try{
    const pairCode=await getPairCode();
    if(!pairCode){navigation.replace('DeviceRegistration');return;}
    if(mounted)setCode(pairCode);
    const deviceUuid=await getDeviceUuid();
    connectDeviceSocket(deviceUuid,data=>{
      if(data?.connected && mounted){setConnected(true);setMessage('TV connected successfully');navigation.replace('MediaSync');}
      else if(mounted)setMessage(`Device status: ${data?.approval_status || 'waiting'}`);
    });
    const poll=async()=>{
      try{
       const status=await checkPairStatus(pairCode);
       if(!mounted)return;
       if(status.is_paired){setConnected(true);setMessage('Device approved. Preparing media sync...');navigation.replace('MediaSync');return;}
       setMessage('Waiting for admin to pair this screen');
      }catch(e){if(mounted)setError(e.response?.data?.message || 'Cannot reach server');}
      if(mounted)timer=setTimeout(poll,5000);
    };
    poll();
   }catch(e){if(mounted)setError(e.message);}
  };
  start();
  return ()=>{mounted=false;if(timer)clearTimeout(timer);disconnectDeviceSocket();};
 },[navigation]);

 return <ScreenShell title="Connect your screen" subtitle="Pair this TV with your AdverTV dashboard">
  <View style={styles.card}>
   <Text style={styles.label}>YOUR PAIRING CODE</Text>
   <Text style={styles.code}>{code || '------'}</Text>
   <Text style={styles.message}>{message}</Text>
   <ActivityIndicator color={colors.red} size="large" style={{marginVertical:18}}/>
   {!!error && <Text style={styles.error}>{error}</Text>}
   <Text style={styles.help}>Open Admin Dashboard → Screens → Add Device, then enter the code shown above.</Text>
   <ActionButton title="Check connection" secondary onPress={()=>navigation.replace('DeviceConnection')}/>
  </View>
 </ScreenShell>;
}
const styles=StyleSheet.create({
 card:{backgroundColor:colors.panel,borderWidth:1,borderColor:colors.border,borderRadius:18,padding:32,maxWidth:650,width:'100%',alignSelf:'center',alignItems:'center'},
 label:{color:colors.muted,fontSize:12,letterSpacing:2,fontWeight:'800'},
 code:{color:colors.text,fontSize:58,fontWeight:'900',letterSpacing:12,marginVertical:18},
 message:{color:colors.green,fontSize:17,fontWeight:'700'},
 help:{color:colors.muted,fontSize:14,textAlign:'center',lineHeight:22,marginBottom:12},
 error:{color:'#FCA5A5',marginBottom:10}
});
