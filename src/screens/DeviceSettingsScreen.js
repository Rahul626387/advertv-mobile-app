import React,{useState} from 'react';
import {View,Text,TextInput,StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ScreenShell from '../components/ScreenShell';
import ActionButton from '../components/ActionButton';
import {colors} from '../theme';
import {getDeviceUuid} from '../services/device';

export default function DeviceSettingsScreen({navigation}) {
 const [uuid,setUuid]=useState('');
 const [saved,setSaved]=useState(false);
 React.useEffect(()=>{getDeviceUuid().then(setUuid);},[]);
 const reset=async()=>{
  await AsyncStorage.removeItem('advertv_pair_code');
  navigation.replace('DeviceRegistration');
 };
 return <ScreenShell title="Device settings" subtitle="Device information and connection options">
  <View style={styles.card}>
   <Text style={styles.label}>DEVICE UUID</Text>
   <Text selectable style={styles.uuid}>{uuid||'Loading...'}</Text>
   <Text style={styles.note}>Keep this identifier private. It identifies this TV in your AdverTV installation.</Text>
   <ActionButton title="Re-register device" secondary onPress={reset}/>
   <ActionButton title="Back to screen" onPress={()=>navigation.replace('DeviceConnection')}/>
  </View>
 </ScreenShell>;
}
const styles=StyleSheet.create({
 card:{backgroundColor:colors.panel,borderWidth:1,borderColor:colors.border,borderRadius:18,padding:30,maxWidth:650,width:'100%',alignSelf:'center'},
 label:{color:colors.muted,fontWeight:'800',letterSpacing:1,fontSize:12},
 uuid:{color:colors.text,fontSize:16,marginTop:12},
 note:{color:colors.muted,lineHeight:22,marginVertical:18}
});
